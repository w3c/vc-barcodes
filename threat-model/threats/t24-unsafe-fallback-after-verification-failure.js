(function () {
  var threat = {
  "id": "T24",
  "name": "Unsafe Fallback after Verification Failure",
  "desc": "Many physical documents carry machine-readable data outside the Verifiable Credential Barcode (VCB), such as the other fields of a PDF417 barcode or a machine-readable zone, that a scanner can read even when the VCB cannot be verified. A VCB can be found but fail to [=P3|decode=], carry a proof that is missing or malformed, carry a proof that does not verify, or carry a proof that cannot be checked because the [=F3|issuer's verification method cannot be retrieved=]. [=E3|Verifier=] software that responds by silently falling back to displaying the other data, or by reporting only a generic error, misleads the operator into trusting data that the [=O2|signature=] no longer protects. An attacker who alters that data can deliberately damage or corrupt the VCB to trigger such a fallback.",
  "response": [
    {
      "id": "R24",
      "name": "Fail Closed and Explain the Outcome",
      "type": "Reduce",
      "desc": "[=E3|Verifier=] software never presents a document as verified unless [=P4|proof verification=] succeeded, and never processes a document whose VCB failed to decode or verify as if it carried no VCB. It distinguishes failures that indicate a damaged, altered, or forged barcode from failures to complete verification, tells the operator which occurred and why, and clearly marks any data it displays from the document as unverified. Retries are limited: a rescan for optical capture errors, and a time limit on steps that depend on the network, after which the result is reported rather than left pending. Verifiers that operate without an operator refer such documents for manual inspection. The specification's requirements are in <a href=\"https://w3c.github.io/vc-barcodes/#handling-verification-failures\">Handling Verification Failures</a>."
    }
  ],
  "elements": [
    "E3",
    "P3",
    "P4",
    "P5",
    "O1",
    "O2",
    "O4",
    "S4",
    "C3"
  ],
  "tags": [
    "security",
    "safety"
  ],
  "taxonomyName": "STRIDE",
  "taxonomyClass": "Spoofing"
};

  window.ThreatModel.register(threat);
})();
