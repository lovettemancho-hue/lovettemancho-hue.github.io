/* vault.js — the lock on Lovette's letters.
   Her passphrase unlocks a private key; every letter is sealed to the matching public key.
   Anyone can seal a letter for her; only her passphrase can open one.
   ECDH P-256 + HKDF-SHA-256 + AES-GCM-256, passphrase via PBKDF2-SHA-256 (600,000 rounds).
   Runs in browsers and in Node 20+ (globalThis.crypto). */
(function (root) {
  'use strict';
  var C = (root.crypto && root.crypto.subtle) ? root.crypto : (typeof require === 'function' ? require('crypto').webcrypto : null);
  var S = C.subtle;
  var ITER = 600000;
  var enc = new TextEncoder(), dec = new TextDecoder();

  function b64(bytes) {
    bytes = bytes instanceof Uint8Array ? bytes : new Uint8Array(bytes);
    var s = '', CH = 0x8000;
    for (var i = 0; i < bytes.length; i += CH) s += String.fromCharCode.apply(null, bytes.subarray(i, i + CH));
    return btoa(s);
  }
  function unb64(str) {
    var s = atob(str), out = new Uint8Array(s.length);
    for (var i = 0; i < s.length; i++) out[i] = s.charCodeAt(i);
    return out;
  }
  function rand(n) { var a = new Uint8Array(n); C.getRandomValues(a); return a; }

  function passKey(pass, salt, iter) {
    return S.importKey('raw', enc.encode(pass.normalize('NFC')), 'PBKDF2', false, ['deriveKey']).then(function (k) {
      return S.deriveKey({ name: 'PBKDF2', hash: 'SHA-256', salt: salt, iterations: iter || ITER }, k, { name: 'AES-GCM', length: 256 }, false, ['encrypt', 'decrypt']);
    });
  }

  /* make a new key pair locked with a passphrase -> keys.json content */
  function createKeys(pass) {
    return S.generateKey({ name: 'ECDH', namedCurve: 'P-256' }, true, ['deriveBits']).then(function (kp) {
      return Promise.all([S.exportKey('jwk', kp.publicKey), S.exportKey('jwk', kp.privateKey)]);
    }).then(function (j) { return wrap(j[0], j[1], pass); });
  }
  function wrap(pubJwk, privJwk, pass) {
    var salt = rand(16), iv = rand(12);
    return passKey(pass, salt, ITER).then(function (k) {
      return S.encrypt({ name: 'AES-GCM', iv: iv }, k, enc.encode(JSON.stringify(privJwk)));
    }).then(function (ct) {
      return { v: 1, kdf: { name: 'PBKDF2', hash: 'SHA-256', iter: ITER, salt: b64(salt) }, pub: pubJwk, wrapped: { iv: b64(iv), ct: b64(ct) } };
    });
  }
  /* passphrase -> { priv: CryptoKey, privJwk, pubJwk }; rejects on a wrong passphrase */
  function unlock(keys, pass) {
    return passKey(pass, unb64(keys.kdf.salt), keys.kdf.iter).then(function (k) {
      return S.decrypt({ name: 'AES-GCM', iv: unb64(keys.wrapped.iv) }, k, unb64(keys.wrapped.ct));
    }).then(function (pt) {
      var privJwk = JSON.parse(dec.decode(pt));
      return S.importKey('jwk', privJwk, { name: 'ECDH', namedCurve: 'P-256' }, false, ['deriveBits']).then(function (priv) {
        return { priv: priv, privJwk: privJwk, pubJwk: keys.pub };
      });
    });
  }
  function changePass(session, newPass) { return wrap(session.pubJwk, session.privJwk, newPass); }

  function boxKey(bits, salt) {
    return S.importKey('raw', bits, 'HKDF', false, ['deriveKey']).then(function (k) {
      return S.deriveKey({ name: 'HKDF', hash: 'SHA-256', salt: salt, info: enc.encode('lm-letter-v1') }, k, { name: 'AES-GCM', length: 256 }, false, ['encrypt', 'decrypt']);
    });
  }
  /* seal bytes (Uint8Array) or a string to a public key */
  function seal(pubJwk, data) {
    var bytes = typeof data === 'string' ? enc.encode(data) : data;
    var eph, ephJwk, iv = rand(12), salt = rand(16);
    return Promise.all([
      S.generateKey({ name: 'ECDH', namedCurve: 'P-256' }, true, ['deriveBits']),
      S.importKey('jwk', pubJwk, { name: 'ECDH', namedCurve: 'P-256' }, false, [])
    ]).then(function (r) {
      eph = r[0];
      return Promise.all([S.exportKey('jwk', eph.publicKey), S.deriveBits({ name: 'ECDH', public: r[1] }, eph.privateKey, 256)]);
    }).then(function (r) {
      ephJwk = { kty: r[0].kty, crv: r[0].crv, x: r[0].x, y: r[0].y };
      return boxKey(r[1], salt);
    }).then(function (k) {
      return S.encrypt({ name: 'AES-GCM', iv: iv }, k, bytes);
    }).then(function (ct) {
      return { v: 1, epk: ephJwk, salt: b64(salt), iv: b64(iv), ct: b64(ct) };
    });
  }
  /* open a sealed box -> Uint8Array */
  function open(session, box) {
    return S.importKey('jwk', box.epk, { name: 'ECDH', namedCurve: 'P-256' }, false, []).then(function (epk) {
      return S.deriveBits({ name: 'ECDH', public: epk }, session.priv, 256);
    }).then(function (bits) { return boxKey(bits, unb64(box.salt)); })
      .then(function (k) { return S.decrypt({ name: 'AES-GCM', iv: unb64(box.iv) }, k, unb64(box.ct)); })
      .then(function (pt) { return new Uint8Array(pt); });
  }
  function openText(session, box) { return open(session, box).then(function (b) { return dec.decode(b); }); }

  var Vault = { createKeys: createKeys, unlock: unlock, changePass: changePass, seal: seal, open: open, openText: openText, b64: b64, unb64: unb64, ITER: ITER };
  if (typeof module !== 'undefined' && module.exports) module.exports = Vault; else root.Vault = Vault;
})(typeof window !== 'undefined' ? window : globalThis);
