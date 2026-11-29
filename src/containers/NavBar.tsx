import { memo } from "react";
import { StyleSheet, Text, View } from "react-native";
import { useServers } from "../states/servers";
import { PING_TIMEOUT_VALUE } from "../utils/query";
import { sc } from "../utils/sizeScaler";

const NavBar = memo(() => {
  const { selected } = useServers();
  const online = !!selected && selected.ping < PING_TIMEOUT_VALUE;
  const count = selected ? `${selected.playerCount}/${selected.maxPlayers || 500}` : "—";

  return (
    <View style={styles.container}>
      <View style={styles.pill}>
        <View style={[styles.dot, { backgroundColor: online ? "#25D979" : "#D9A441" }]} />
        <Text style={styles.status}>{online ? "Online" : "Đang kết nối"} · {count}</Text>
      </View>
    </View>
  );
});

const styles = StyleSheet.create({
  container: { width: "100%", height: sc(38), alignItems: "center", justifyContent: "center", zIndex: 2 },
  pill: { height: sc(29), paddingHorizontal: sc(14), borderRadius: 30, borderWidth: 1, borderColor: "#26332E", backgroundColor: "#101817", flexDirection: "row", alignItems: "center" },
  dot: { width: sc(8), height: sc(8), borderRadius: 8, marginRight: sc(8) },
  status: { color: "#DDE8E1", fontSize: sc(12), fontWeight: "800" },
});

NavBar.displayName = "NavBar";
export default NavBar;
