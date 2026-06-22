const dns = require("dns");

dns.resolveSrv(
  "_mongodb._tcp.cluster0.ilt2jk2.mongodb.net",
  (err, records) => {
    if (err) {
      console.error("ERROR:");
      console.error(err);
      return;
    }

    console.log(records);
  }
);