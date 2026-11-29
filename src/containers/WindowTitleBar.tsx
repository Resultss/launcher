import { invoke } from "@tauri-apps/api";
import { appWindow } from "@tauri-apps/api/window";
import { useTranslation } from "react-i18next";
import { memo, useCallback, useMemo } from "react";
import { ColorValue, Pressable, StyleSheet, TouchableOpacity, View } from "react-native";
import Icon from "../components/Icon";
import Text from "../components/Text";
import { IN_GAME, IN_GAME_PROCESS_ID } from "../constants/app";
import { images } from "../constants/images";
import { useSettingsModal } from "../states/settingsModal";
import { useTheme } from "../states/theme";
import { sc } from "../utils/sizeScaler";

interface NativeButtonProps { size?: number; iconSize?: number; image: string; title?: string; onPress: () => void; }
const NativeWindowTitleBarButtons = memo<NativeButtonProps>(({ size = sc(30), image, onPress, iconSize = 15, title = "" }) => {
  const { theme } = useTheme();
  return <div className="titlebar-button" style={{ height: size, width: size, borderRadius: sc(3) }}>
    {/* @ts-ignore */}<Pressable style={{ height: "100%", width: "100%", justifyContent: "center", alignItems: "center" }} onPress={onPress}>
      <Icon title={title} image={image} size={iconSize} color={theme.textPrimary} />
    </Pressable>
  </div>;
});
interface CustomButtonProps { size?: number; iconSize?: number; image: string; title?: string; onPress: () => void; marginRight?: number; className?: string; color?: ColorValue; backgroundColor?: string; }
const CustomWindowTitleBarButtons = memo<CustomButtonProps>(({ size = sc(30), image, onPress, iconSize = sc(20), title = "", className, marginRight = 0, color, backgroundColor }) => {
  const isSvg = useMemo(() => image.includes(".svg"), [image]);
  return <div className={className} style={{ height: size, width: size, borderRadius: sc(7), marginRight, backgroundColor }}>
    {/* @ts-ignore */}<Pressable style={{ height: "100%", width: "100%", justifyContent: "center", alignItems: "center" }} onPress={onPress}>
      <Icon svg={isSvg} title={title} image={image} size={iconSize} color={color} />
    </Pressable>
  </div>;
});

const WindowTitleBar = memo(() => {
  const { t } = useTranslation();
  const { theme, themeType, setTheme } = useTheme();
  const { show: showSettings } = useSettingsModal();
  const handleReconnect = useCallback(() => invoke("send_message_to_game", { id: IN_GAME_PROCESS_ID, message: "reconnect" }), []);
  const handleThemeToggle = useCallback(() => setTheme(themeType === "dark" ? "light" : "dark"), [themeType, setTheme]);
  const handleMinimize = useCallback(() => appWindow.minimize(), []);
  const handleMaximize = useCallback(() => appWindow.toggleMaximize(), []);
  const handleClose = useCallback(() => {
    if (IN_GAME) invoke("send_message_to_game", { id: IN_GAME_PROCESS_ID, message: "close_overlay" });
    setTimeout(() => appWindow.close(), IN_GAME ? 300 : 0);
  }, []);
  const themeIcon = useMemo(() => themeType === "dark" ? images.icons.lightTheme : images.icons.darkTheme, [themeType]);
  return <View style={[styles.main, { borderBottomColor: "#1D2924" }]}>
    <View style={styles.leftSection}>
      <View style={styles.logoContainer}><Icon image={images.icons.omp} size={sc(25)} /></View>
      <View style={styles.brandText}>
        <Text semibold size={3} color="#F0F6F2">GTA NETWORK</Text>
        <Text size={0} color="#7D8C83">L A U N C H E R   <Text semibold color="#28D979">v1.0.0</Text></Text>
      </View>
    </View>
    {!IN_GAME && <div data-tauri-drag-region style={styles.dragRegion as any} />}
    <View style={styles.rightSection}>
      {IN_GAME && <TouchableOpacity onPress={handleReconnect} style={styles.reconnectButton}><Text color="white" semibold>{t("reconnect")}</Text></TouchableOpacity>}
      <CustomWindowTitleBarButtons image={themeIcon} marginRight={sc(8)} onPress={handleThemeToggle} color={theme.textSecondary} />
      {!IN_GAME && <CustomWindowTitleBarButtons title={t("settings")} image={images.icons.settings} marginRight={sc(10)} color={theme.textSecondary} backgroundColor="#111A17" onPress={showSettings} />}
      {!IN_GAME && <NativeWindowTitleBarButtons title={t("minimize")} image={images.icons.windowMinimize} onPress={handleMinimize} />}
      {!IN_GAME && <NativeWindowTitleBarButtons title={t("maximize")} image={images.icons.windowMaximize} onPress={handleMaximize} />}
      <NativeWindowTitleBarButtons title={t("close")} image={images.icons.windowClose} onPress={handleClose} />
    </View>
  </View>;
});

const styles = StyleSheet.create({
  main: { width: "100%", flexDirection: "row", justifyContent: "space-between", alignItems: "center", paddingTop: sc(10), paddingHorizontal: sc(18), paddingBottom: sc(8), borderBottomWidth: 1 },
  leftSection: { flexDirection: "row", alignItems: "center", flex: 1 },
  logoContainer: { height: sc(34), width: sc(34), alignItems: "center", justifyContent: "center", borderRadius: sc(7), backgroundColor: "#10251B" },
  brandText: { marginLeft: sc(10) },
  dragRegion: { position: "absolute", top: 0, left: 0, height: sc(32), width: "100%", zIndex: -1 },
  rightSection: { flexDirection: "row", alignItems: "center", height: "100%" },
  reconnectButton: { height: sc(35), alignItems: "center", justifyContent: "center", paddingHorizontal: sc(20), borderRadius: sc(5), backgroundColor: "#20C96C" },
});
NativeWindowTitleBarButtons.displayName = "NativeWindowTitleBarButtons";
CustomWindowTitleBarButtons.displayName = "CustomWindowTitleBarButtons";
WindowTitleBar.displayName = "WindowTitleBar";
export default WindowTitleBar;
