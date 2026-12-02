(function () {
  var threat = {
  "id": "T16",
  "name": "Over-Disclosure due to Compelled Presentation",
  "desc": "A Verifiable Credential embedded in an optical barcode is a static, all-or-nothing artifact: presenting the barcode discloses every signed attribute it carries, with no mechanism for selective disclosure. A [=E2|holder=] compelled to present the document for one purpose necessarily reveals all of its signed contents, potentially exposing more personal information than the interaction requires.",
  "response": [
    {
      "id": "R16.1",
      "name": "Data Minimization at Issuance",
      "type": "Reduce",
      "desc": "[=E1|Issuers=] can mitigate over-disclosure up front by encoding only the attributes essential to a document's purpose, and ecosystems that require minimal disclosure at presentation time can consider complementary credentials in other forms."
    },
    {
      "id": "R16.2",
      "name": "Do Not Use Optical Barcodes When Selective Disclosure is a Requirement",
      "type": "Accept",
      "desc": "Because the optical barcode carries a static signature over a fixed field set, selective disclosure at presentation time is not possible through this specification. The lack of a selective disclosure capability in a static barcode is acknowledged and accepted for the use cases this specification targets. Selective disclosure mechanisms for Data Integrity, such as the <code>ecdsa-sd-2023</code> and <code>bbs-2023</code> cryptosuites, require the [=E2|holder=] to derive a new proof for each presentation, which a printed barcode cannot do. No selective disclosure mechanism is planned for this specification; ecosystems that require one use a digital presentation, for example from the holder's device, alongside or instead of the barcode."
    },
    {
      "id": "R16.3",
      "name": "Verifier-Side Minimization",
      "type": "Reduce",
      "desc": "Although a [=E3|verifier=] reads every attribute in the barcode, verifier software processes, displays, and retains only the attributes that the interaction requires; an age check, for example, displays only whether the holder meets the age requirement. The barcode cannot enforce this technically; it is enforced through the policies, regulations, and software certification that govern verifiers (see also <a href=\"#t7-untrusted-verification-software\">T7</a>)."
    }
  ],
  "elements": [
    "E2",
    "E3",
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
