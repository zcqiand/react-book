const [whitelist, setWhitelist] = useState("");
const [blacklist, setBlacklist] = useState("");
useEffect(() => {
  apiClient.get<LoginSecurity>("/login-security").then((r) => {
    setConfig(r.data);
    setWhitelist(r.data.ipWhitelist.join(", "));
    setBlacklist(r.data.ipBlacklist.join(", "));
  });
}, []);