(function () {
  var threat = {
  "id": "T15",
  "name": "Correlation via Status List Retrieval",
  "desc": "The <code>terseStatusListBaseUrl</code> and <code>terseStatusListIndex</code> position a document within a specific [=O3|status list=]. When a [=E3|verifier=] performs an online [=P6|status check=], the host of the [=S2|status list store=] observes the request, learns that a verification involving that list is occurring, and can correlate it with the verifier's network origin and time. Over many verifications, the [=E1|issuer=] or list host can build a picture of where and when documents are checked.",
  "response": [
    {
      "id": "R15.1",
      "name": "Group Privacy in Status Lists and Cacheable Retrieval",
      "type": "Reduce",
      "desc": "The design of the bitstring status list groups many documents into a single shared list so that fetching it only reveals interest in the list, not in a specific [=E2|holder=]. Status lists are sized to preserve adequate herd privacy. Static, cacheable hosting behind a content distribution network (CDN) lets a [=E3|verifier=] retrieve a whole list and reuse it, reducing the frequency and granularity observable by the verification list host."
    },
    {
      "id": "R15.2",
      "name": "Verifier Caching and Scheduled Retrieval",
      "type": "Reduce",
      "desc": "[=E3|Verifiers=] cache the status lists they retrieve, as the <a href=\"https://www.w3.org/TR/vc-bitstring-status-list/#verifier-caching\">Bitstring Status List</a> specification recommends, and can refresh them on a schedule that does not depend on when documents are presented, so that the host of the [=S2|status list store=] learns only that a verifier keeps a copy of a list, not when or how often documents on it are checked. Verifiers can also retrieve lists through proxies, or mechanisms such as Oblivious HTTP, that hide their network origin from the host. Caching trades privacy against timeliness: a cached list does not reflect status changes made after it was retrieved (see <a href=\"#t11-stale-status-via-aggressive-caching\">T11</a>), so verifiers choose a refresh interval that fits the assurance they need. [=E1|Issuers=] that do not need to revoke or suspend a document omit status information from it, which removes this threat for that document at the cost of the ability to change its status (see <a href=\"#t4-acceptance-of-a-revoked-or-suspended-document\">T4</a>)."
    }
  ],
  "elements": [
    "E1",
    "F4",
    "O1",
    "O3",
    "O4",
    "P6",
    "S2"
  ],
  "tags": [
    "privacy"
  ],
  "taxonomyName": "STRIDE",
  "taxonomyClass": "Information Disclosure"
};

  window.ThreatModel.register(threat);
})();
