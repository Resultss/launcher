import { memo, useMemo } from "react";
import {
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import { useJoinServerPrompt } from "../../states/joinServerPrompt";
import { useServers } from "../../states/servers";
import { useSettings } from "../../states/settings";
import { useSettingsModal } from "../../states/settingsModal";
import { useTheme } from "../../states/theme";
import { sc } from "../../utils/sizeScaler";
import { PING_TIMEOUT_VALUE } from "../../utils/query";

const MainView = memo(() => {
  const { selected: server } = useServers();
  const { nickName, setNickName, gtasaPath } = useSettings();
  const { theme } = useTheme();
  const { show: showSettings } = useSettingsModal();
  const { showPrompt, setServer } = useJoinServerPrompt();

  const online = !!server && server.ping < PING_TIMEOUT_VALUE;
  const playerText = server ? `${server.playerCount}/${server.maxPlayers || 500}` : "—";
  const installLabel = useMemo(
    () => (gtasaPath ? "Đã chọn thư mục GTA San Andreas" : "Chưa cấu hình thư mục GTA San Andreas"),
    [gtasaPath]
  );

  const handlePlay = () => {
    if (!server) return;
    setServer(server);
    showPrompt(true);
  };

  return (
    <View style={styles.page}>
      <View style={styles.backdropGlow} />
      <View style={styles.hero}>
        <View style={styles.heroCopy}>
          <View style={styles.eyebrowRow}>
            <View style={styles.eyebrowLine} />
            <Text style={styles.eyebrow}>ROLEPLAY · SAN ANDREAS · VIỆT NAM</Text>
          </View>
          <Text style={styles.heroTitle}>GTA</Text>
          <Text style={styles.heroTitleAccent}>NETWORK</Text>
          <Text style={styles.description}>
            Thế giới nhập vai San Andreas dành cho cộng đồng Việt Nam.
            {"\n"}Tạo câu chuyện của riêng bạn và bắt đầu hành trình ngay hôm nay!
          </Text>
          <View style={styles.statsRow}>
            <View style={styles.statCard}>
              <Text style={styles.statLabel}>MÁY CHỦ</Text>
              <Text style={styles.statValue}>{server?.hostname || "GTA Network"}</Text>
            </View>
            <View style={styles.statCard}>
              <Text style={styles.statLabel}>CLIENT</Text>
              <Text style={styles.statValue}>GTA Network</Text>
            </View>
            <View style={styles.statCard}>
              <Text style={styles.statLabel}>NGƯỜI CHƠI</Text>
              <Text style={styles.statValue}>{playerText}</Text>
            </View>
          </View>
        </View>

        <View style={styles.profileCard}>
          <View style={styles.profileTabs}>
            <Text style={styles.profileTabActive}>SẴN SÀNG THAM GIA</Text>
          </View>
          <Text style={styles.fieldLabel}>TÊN NHÂN VẬT</Text>
          <TextInput
            value={nickName}
            onChangeText={setNickName}
            placeholder="Nhập tên nhân vật"
            placeholderTextColor="#69736F"
            style={styles.input}
          />
          <View style={styles.serverStatusRow}>
            <View style={[styles.statusDot, { backgroundColor: online ? "#27D978" : "#E6A23C" }]} />
            <Text style={styles.statusText}>{online ? "Máy chủ đang trực tuyến" : "Đang chờ phản hồi máy chủ"}</Text>
          </View>
          <Text style={styles.helperText}>
            Tên nhân vật này sẽ được dùng khi bạn vào game. Bạn có thể đổi bất cứ lúc nào.
          </Text>
        </View>
      </View>

      <View style={styles.cityline}>
        {Array.from({ length: 10 }, (_, i) => (
          <View key={i} style={[styles.building, { height: 30 + ((i * 29) % 90), width: 24 + ((i * 13) % 34) }]} />
        ))}
      </View>

      <View style={styles.launchPanel}>
        <View style={styles.checklistRow}>
          <View style={styles.checkCard}>
            <View style={styles.checkIcon}>✓</View>
            <View style={styles.checkCopy}>
              <Text style={styles.checkTitle}>GTA San Andreas</Text>
              <Text style={styles.checkSub}>{gtasaPath ? "Đã cấu hình" : "Cần chọn thư mục game trong Cài đặt"}</Text>
            </View>
          </View>
          <View style={styles.checkCard}>
            <View style={styles.checkIcon}>✓</View>
            <View style={styles.checkCopy}>
              <Text style={styles.checkTitle}>Client GTA Network</Text>
              <Text style={styles.checkSub}>Thành phần launcher</Text>
            </View>
          </View>
          <View style={styles.checkCard}>
            <View style={styles.checkIcon}>✓</View>
            <View style={styles.checkCopy}>
              <Text style={styles.checkTitle}>Kết nối máy chủ</Text>
              <Text style={styles.checkSub}>{online ? "Đã nhận phản hồi" : "Chưa xác nhận kết nối"}</Text>
            </View>
          </View>
        </View>
        <View style={styles.launchBottom}>
          <View style={styles.readyBlock}>
            <View style={styles.readyTitleRow}>
              <Text style={styles.readyTitle}>Sẵn sàng vào GTA Network</Text>
              <Text style={styles.readyPercent}>{gtasaPath && online ? "100%" : "—"}</Text>
            </View>
            <View style={styles.progressTrack}>
              <View style={[styles.progressFill, { width: gtasaPath && online ? "100%" : gtasaPath ? "65%" : "25%" }]} />
            </View>
            <Text style={styles.readyHint}>{installLabel}</Text>
          </View>
          <TouchableOpacity style={styles.settingsButton} onPress={showSettings}>
            <Text style={styles.settingsButtonText}>⚙  CÀI ĐẶT</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.playButton} onPress={handlePlay}>
            <Text style={styles.playIcon}>▶</Text>
            <View>
              <Text style={styles.playTitle}>VÀO GAME</Text>
              <Text style={styles.playSub}>Bắt đầu hành trình</Text>
            </View>
          </TouchableOpacity>
        </View>
      </View>
    </View>
  );
});

const styles = StyleSheet.create({
  page: { flex: 1, width: "100%", backgroundColor: "#070D0D", borderRadius: sc(12), overflow: "hidden", position: "relative" },
  backdropGlow: { position: "absolute", left: -80, top: 80, width: "70%", height: "80%", backgroundColor: "#0B3020", opacity: 0.42, borderRadius: 400 },
  hero: { flex: 1, minHeight: 0, flexDirection: "row", paddingHorizontal: sc(36), paddingTop: sc(30), paddingBottom: sc(18), zIndex: 1 },
  heroCopy: { flex: 1, justifyContent: "center", paddingRight: sc(24) },
  eyebrowRow: { flexDirection: "row", alignItems: "center", marginBottom: sc(18) },
  eyebrowLine: { width: sc(30), height: 2, backgroundColor: "#27D978", marginRight: sc(12) },
  eyebrow: { color: "#27D978", fontSize: sc(12), letterSpacing: 3, fontWeight: "800" },
  heroTitle: { color: "#F4F7F5", fontSize: sc(66), lineHeight: sc(66), fontWeight: "900", letterSpacing: -2 },
  heroTitleAccent: { color: "#37D77D", fontSize: sc(66), lineHeight: sc(68), fontWeight: "900", letterSpacing: -2 },
  description: { color: "#B6C1BC", fontSize: sc(15), lineHeight: sc(22), marginTop: sc(16), maxWidth: 420 },
  statsRow: { flexDirection: "row", marginTop: sc(24), gap: sc(9) },
  statCard: { minWidth: sc(118), padding: sc(12), borderRadius: sc(10), backgroundColor: "#101919", borderWidth: 1, borderColor: "#23302C" },
  statLabel: { color: "#718078", fontSize: sc(10), fontWeight: "800", letterSpacing: 1.5, marginBottom: sc(5) },
  statValue: { color: "#E8F0EC", fontSize: sc(13), fontWeight: "800" },
  profileCard: { width: "34%", minWidth: sc(245), maxWidth: sc(330), alignSelf: "flex-start", backgroundColor: "#0C1313", borderColor: "#202C28", borderWidth: 1, borderRadius: sc(18), padding: sc(20), marginTop: sc(2) },
  profileTabs: { borderBottomWidth: 1, borderBottomColor: "#25312C", paddingBottom: sc(13), marginBottom: sc(18), alignItems: "center" },
  profileTabActive: { color: "#EAF2ED", fontSize: sc(13), fontWeight: "900", letterSpacing: 0.5 },
  fieldLabel: { color: "#78877F", fontSize: sc(10), fontWeight: "800", letterSpacing: 1.5, marginBottom: sc(8) },
  input: { height: sc(42), borderRadius: sc(9), borderWidth: 1, borderColor: "#26332E", backgroundColor: "#070B0B", paddingHorizontal: sc(12), color: "#F2F7F4", fontSize: sc(14) },
  serverStatusRow: { flexDirection: "row", alignItems: "center", marginTop: sc(18) },
  statusDot: { width: 8, height: 8, borderRadius: 8, marginRight: 8 },
  statusText: { color: "#C3CEC8", fontSize: sc(12), fontWeight: "700" },
  helperText: { color: "#74817B", fontSize: sc(11), lineHeight: sc(17), marginTop: sc(14) },
  cityline: { position: "absolute", left: 0, right: 0, bottom: sc(118), height: sc(105), flexDirection: "row", alignItems: "flex-end", justifyContent: "space-around", opacity: 0.3 },
  building: { backgroundColor: "#06120D", borderTopWidth: 3, borderTopColor: "#123D2A" },
  launchPanel: { marginHorizontal: sc(16), marginBottom: sc(14), padding: sc(13), borderRadius: sc(16), borderWidth: 1, borderColor: "#24312C", backgroundColor: "#0A1111", zIndex: 2 },
  checklistRow: { flexDirection: "row", gap: sc(8) },
  checkCard: { flex: 1, minWidth: 0, height: sc(48), borderRadius: sc(10), borderWidth: 1, borderColor: "#26342E", backgroundColor: "#121B18", flexDirection: "row", alignItems: "center", paddingHorizontal: sc(10) },
  checkIcon: { width: sc(22), height: sc(22), borderRadius: 20, backgroundColor: "#153C2A", color: "#29DB7C", textAlign: "center", textAlignVertical: "center", fontWeight: "900", marginRight: sc(9), overflow: "hidden" },
  checkCopy: { flex: 1, minWidth: 0 },
  checkTitle: { color: "#E7EFEA", fontSize: sc(12), fontWeight: "800" },
  checkSub: { color: "#75837B", fontSize: sc(10), marginTop: 2 },
  launchBottom: { flexDirection: "row", alignItems: "center", marginTop: sc(12), gap: sc(9) },
  readyBlock: { flex: 1, minWidth: 0 },
  readyTitleRow: { flexDirection: "row", justifyContent: "space-between", marginBottom: sc(8) },
  readyTitle: { color: "#EAF2ED", fontSize: sc(13), fontWeight: "800" },
  readyPercent: { color: "#2ADB7C", fontSize: sc(13), fontWeight: "900" },
  progressTrack: { height: sc(7), backgroundColor: "#1B2B23", borderRadius: 10, overflow: "hidden" },
  progressFill: { height: "100%", backgroundColor: "#27D978", borderRadius: 10 },
  readyHint: { color: "#87948D", fontSize: sc(10), marginTop: sc(6) },
  settingsButton: { height: sc(48), borderRadius: sc(10), borderWidth: 1, borderColor: "#34443C", paddingHorizontal: sc(13), justifyContent: "center", alignItems: "center" },
  settingsButtonText: { color: "#C2CEC7", fontSize: sc(11), fontWeight: "800" },
  playButton: { height: sc(58), minWidth: sc(190), borderRadius: sc(13), paddingHorizontal: sc(17), backgroundColor: "#23C96C", flexDirection: "row", alignItems: "center", justifyContent: "center", gap: sc(12), shadowColor: "#20D878", shadowOpacity: 0.25, shadowRadius: 12, elevation: 4 },
  playIcon: { color: "#06130B", fontSize: sc(22), fontWeight: "900" },
  playTitle: { color: "#06130B", fontSize: sc(19), fontWeight: "900" },
  playSub: { color: "#07391F", fontSize: sc(10), fontWeight: "800" },
});

export default MainView;
