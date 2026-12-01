(function () {
  var threat = {
  "id": "T26",
  "name": "Downgrade to Legacy Processing",
  "desc": "A [=E3|verifier=] that accepts documents both with and without a Verifiable Credential Barcode (VCB), for example while documents issued before the [=E1|issuer=] adopted VCBs remain valid, has to decide whether a scanned document carries a VCB. Because the VCB sits alongside the legacy data it protects, and the proof is carried in the VCB itself, an attacker who alters a document can remove the VCB; alter the indicator that identifies it, such as the <code>VC1-</code> prefix of a QR code, the PDF417 field or subfile that holds it, or its multibase header, so that it is not recognized; or replace it with a validly signed credential, such as a [=O4|generic verifiable credential=], whose proof does not cover the document's [=O2|optical data=]. A verifier that decides whether to verify a proof from the barcode alone classifies the altered document as a legacy document and never performs [=P4|proof verification=], so the protection the signature provides is bypassed while the document is accepted as an ordinary legacy document.",
  "response": [
    {
      "id": "R26",
      "name": "Decide from Policy, Not from the Barcode",
      "type": "Reduce",
      "desc": "[=E3|Verifiers=] determine whether a VCB is expected from policy held in the [=S3|verifier trust store=], such as the issuers, document types, and periods of issuance for which a VCB is required, rather than from the presence or form of the VCB itself. When a VCB is expected but is absent or not recognized, the document is treated as having failed verification, as described in <a href=\"#t24-unsafe-fallback-after-verification-failure\">T24</a>. An area designated for a VCB that is present but does not conform is treated as a VCB that failed to decode, not as legacy data, and a credential found there is accepted only as an [=O1|OpticalBarcodeCredential=] secured with <code>ecdsa-xi-2023</code>. Because legacy data is unprotected, a policy keyed on a legacy field such as the date of issuance can be evaded by altering that field. Once the longest validity period of a document type has elapsed after the [=E1|issuer=] began including a VCB on every such document, no valid document of that type lacks one, and verifiers can require it without relying on unprotected data. Until then, verifier software gives documents without a VCB no more assurance than any other legacy document and makes that clear to the operator. [=E1|Issuers=] support these policies by publishing which document types carry a VCB and since when. The specification's requirements are in <a href=\"https://w3c.github.io/vc-barcodes/#preventing-downgrade\">Preventing Downgrade to Legacy Processing</a>."
    }
  ],
  "elements": [
    "E1",
    "E3",
    "O1",
    "O2",
    "O4",
    "P3",
    "P4",
    "S3",
    "S4"
  ],
  "tags": [
    "security"
  ],
  "taxonomyName": "STRIDE",
  "taxonomyClass": "Tampering"
};

  window.ThreatModel.register(threat);
})();
