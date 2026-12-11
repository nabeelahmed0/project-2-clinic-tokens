function createClinic(options) {
  const settings = options || {};
  const limit = typeof settings.limit === "number" ? settings.limit : 20;
  const tokens = Array.isArray(settings.tokens)
    ? settings.tokens.map(function (item) {
        return {
          token: item.token,
          name: item.name,
          phone: item.phone,
          status: item.status
        };
      })
    : [];

  function nextTokenNumber() {
    let highest = 0;
    for (let i = 0; i < tokens.length; i++) {
      if (typeof tokens[i].token === "number" && tokens[i].token > highest) {
        highest = tokens[i].token;
      }
    }
    return highest + 1;
  }

  function getTokens() {
    return tokens.map(function (item) {
      return {
        token: item.token,
        name: item.name,
        phone: item.phone,
        status: item.status
      };
    });
  }

  function book(input) {
    const booking = input || {};
    const name = typeof booking.name === "string" ? booking.name.trim() : "";
    const phone = typeof booking.phone === "string" ? booking.phone.trim() : "";

    if (!name) {
      return { ok: false, error: "Name is required." };
    }
    if (!phone) {
      return { ok: false, error: "Phone number is required." };
    }

    for (let i = 0; i < tokens.length; i++) {
      if (tokens[i].status === "waiting" && tokens[i].phone === phone) {
        return { ok: false, error: "This phone number already has a waiting token." };
      }
    }

    let activeCount = 0;
    for (let i = 0; i < tokens.length; i++) {
      if (tokens[i].status === "waiting" || tokens[i].status === "called") {
        activeCount++;
      }
    }
    if (activeCount >= limit) {
      return { ok: false, error: "The daily patient limit has been reached." };
    }

    const token = nextTokenNumber();
    tokens.push({
      token: token,
      name: name,
      phone: phone,
      status: "waiting"
    });
    return { ok: true, token: token };
  }

  function cancel(token) {
    for (let i = 0; i < tokens.length; i++) {
      if (tokens[i].token === token) {
        if (tokens[i].status !== "waiting") {
          return { ok: false, error: "Only a waiting token can be cancelled." };
        }
        tokens[i].status = "cancelled";
        return { ok: true };
      }
    }
    return { ok: false, error: "Token not found." };
  }

  function callNext() {
    let next = null;
    for (let i = 0; i < tokens.length; i++) {
      if (tokens[i].status === "waiting" &&
          (next === null || tokens[i].token < next.token)) {
        next = tokens[i];
      }
    }
    if (next === null) {
      return { ok: false, error: "There is nobody waiting." };
    }
    next.status = "called";
    return { ok: true, token: next.token };
  }

  return {
    book: book,
    cancel: cancel,
    callNext: callNext,
    getTokens: getTokens
  };
}
