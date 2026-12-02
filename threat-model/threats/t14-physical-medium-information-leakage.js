(function () {
  var threat = {
  "id": "T14",
  "name": "Theft Of or Information Leakage Through Physical Media",
  "desc": "Presenting a Verifiable Credential Barcode exposes information through the physical, optical medium in ways a digital credential presentation does not. The barcode can be captured without the [=E2|holder=]'s awareness or consent. For example, a high-resolution camera at a convenience store, or a scanner reading at a distance, can record the encoded bytes from the surface of the [=S4|document=]. Any data placed in the barcode can therefore be harvested by parties the [=E2|holder=] never intended to read it and combined across locations to track the holder. Physical documents can also be stolen.",
  "response": [
    {
      "id": "R14.1",
      "name": "Minimize Sensitive Data and Handle Documents Appropriately",
      "type": "Reduce",
      "desc": "For an [=O1|OpticalBarcodeCredential=], the Verifiable Credential Barcode adds only an issuer identifier, a digital signature, and optional status information to data that the document already exposes, whereas a [=O4|generic verifiable credential=] expressed as a barcode exposes every claim it contains. [=E1|Issuers=] minimize the amount of highly sensitive data that is placed in the barcode to only that necessary for the document's purpose. Holders are made aware that careless display of a document containing a barcode with sensitive data in it can result in data leakage. The residual risk that data in a barcode can be captured from the physical medium without the holder's awareness is acknowledged as out of scope for this specification."
    },
    {
      "id": "R14.2",
      "name": "Do Not Treat Verifiable Credential Barcodes as Defense Against Physical Theft",
      "type": "Accept",
      "desc": "Physical documents can be stolen. The digital signature mechanisms that Verifiable Credential Barcodes use to add security to the contents of a physical document are not protection against theft of the document."
    },
    {
      "id": "R14.3",
      "name": "No Confidentiality for Barcode Contents",
      "type": "Accept",
      "desc": "This specification does not provide, and does not plan to add, confidentiality mechanisms such as encryption for the contents of a barcode. Ecosystems that need confidentiality at presentation time should use digital presentation mechanisms that support confidentiality techniques such as encryption alongside or instead of a barcode. We also note that a mechanism to encrypt barcode contents could be layered on top of the Verifiable Credential Barcode technology."
    }
  ],
  "elements": [
    "E2",
    "O1",
    "O4",
    "S4"
  ],
  "tags": [
    "privacy"
  ],
  "taxonomyName": "STRIDE",
  "taxonomyClass": "Information Disclosure"
};

  window.ThreatModel.register(threat);
})();
