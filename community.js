const WorldCommunity = {
  postsKey: "bddev_world_posts_v1",
  friendsKey: "bddev_world_friends_v1",
  chatKey: "bddev_world_chats_v1",

  publishProjectPost(authorCodeName, title, language, codeSnippet) {
    if (!title.trim() || !codeSnippet.trim()) {
      return { ok: false, msg: "প্রজেক্টের নাম ও কোড লিখুন।" };
    }
    const posts = JSON.parse(localStorage.getItem(this.postsKey) || "[]");
    posts.unshift({
      id: "post-" + Date.now(),
      author: authorCodeName,
      title: title.trim(),
      language: language.trim() || "Code",
      code: codeSnippet.trim(),
      time: new Date().toLocaleTimeString()
    });
    localStorage.setItem(this.postsKey, JSON.stringify(posts));
    return { ok: true, msg: "প্রজেক্ট ও কোড জগতের ফিডে পোস্ট হয়েছে!" };
  },

  getPosts() {
    return JSON.parse(localStorage.getItem(this.postsKey) || "[]");
  },

  addFriendByCodeName(myCode, targetCode) {
    const cleanTarget = targetCode.trim();
    if (!cleanTarget || cleanTarget.toLowerCase() === myCode.toLowerCase()) {
      return { ok: false, msg: "সঠিক অন্য ইউজারের কোড নাম দিন।" };
    }
    const friends = JSON.parse(localStorage.getItem(this.friendsKey) || "[]");
    if (!friends.includes(cleanTarget)) {
      friends.push(cleanTarget);
      localStorage.setItem(this.friendsKey, JSON.stringify(friends));
    }
    return { ok: true, msg: `${cleanTarget} ফ্রেন্ড লিস্টে যুক্ত হয়েছে।` };
  },

  getFriends() {
    return JSON.parse(localStorage.getItem(this.friendsKey) || "[]");
  },

  sendMessage(fromCode, toCode, messageText) {
    if (!toCode.trim() || !messageText.trim()) return [];
    const chats = JSON.parse(localStorage.getItem(this.chatKey) || "[]");
    chats.push({
      from: fromCode,
      to: toCode.trim(),
      text: messageText.trim(),
      time: new Date().toLocaleTimeString()
    });
    localStorage.setItem(this.chatKey, JSON.stringify(chats));
    return chats;
  },

  getMessagesWith(myCode, friendCode) {
    const chats = JSON.parse(localStorage.getItem(this.chatKey) || "[]");
    return chats.filter(
      (c) =>
        (c.from === myCode && c.to === friendCode) ||
        (c.from === friendCode && c.to === myCode)
    );
  }
};