(function () {
  var threat = {
  "id": "T25",
  "name": "Unavailable Verification Method at Point of Inspection",
  "desc": "Physical documents are often inspected where network connectivity is intermittent or absent, such as at roadside stops, border crossings, or remote kiosks. A [=E3|verifier=] that has to retrieve the [=E1|issuer's=] verification method from the [=S5|external verification method=] store ([=F3|F3b=]) at the time of inspection cannot complete [=P4|proof verification=] when connectivity is lost or that store is unreachable, whether through an outage or an attacker's deliberate disruption. Verification then stalls, or the verifier comes under pressure to accept the document without verifying it.",
  "response": [
    {
      "id": "R25",
      "name": "Pre-Provisioned Verification Methods and Bounded Waiting",
      "type": "Reduce",
      "desc": "[=E3|Verifiers=] that operate where connectivity is unreliable obtain the verification methods of the [=E1|issuers=] they trust in advance and hold them in the [=S3|verifier trust store=] ([=F3|F3a=]), so that proof verification needs no network access at the time of inspection. They refresh those verification methods when connectivity allows, so that rotated or revoked keys are not trusted indefinitely. Where a verification method still has to be retrieved, verifier software limits the time it waits and reports an indeterminate result, handled as described in <a href=\"#t24-unsafe-fallback-after-verification-failure\">T24</a>, rather than accepting the document. [=E1|Issuers=] publish their verification methods on resilient infrastructure and change them infrequently, so that pre-provisioned copies remain usable."
    }
  ],
  "elements": [
    "E1",
    "E3",
    "F3",
    "S3",
    "S5",
    "P4",
    "C3"
  ],
  "tags": [
    "security"
  ],
  "taxonomyName": "STRIDE",
  "taxonomyClass": "Denial of Service"
};

  window.ThreatModel.register(threat);
})();
