import { Pressable, StyleSheet, View } from "react-native";
import { Upload, FileText, Bell, UserRound } from "lucide-react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { Image } from "expo-image";

import { ThemedText } from "@/components/themed-text";

type AppHeaderProps = {
  onUpload?: () => void;
  onSheets?: () => void;
  onNotifications?: () => void;
  onAccount?: () => void;
};

export default function AppHeader({
  onUpload,
  onSheets,
  onNotifications,
  onAccount,
}: AppHeaderProps) {
 const actions = [
   { label: "업로드", icon: Upload, onPress: onUpload },
   { label: "시험지", icon: FileText, onPress: onSheets },
   { label: "알림", icon: Bell, onPress: onNotifications },
   { label: "계정", icon: UserRound, onPress: onAccount },
 ];
  const insets = useSafeAreaInsets();

  return (
    <View style={{ ...styles.container, paddingTop: insets.top }}>
      <View style={styles.logo}>
        <Image
          style={styles.image}
          source={require("@/assets/icons/main.png")}
        />
      </View>

      <View style={styles.actions}>
        {actions.map(({ label, icon: Icon, onPress }) => (
          <Pressable
            key={label}
            onPress={onPress}
            accessibilityRole="button"
            accessibilityLabel={label}
            style={({ pressed }) => [
              styles.actionButton,
              pressed && styles.pressed,
            ]}
          >
            <Icon size={21} color="#208AEF" strokeWidth={2} />
            <ThemedText style={styles.actionLabel}>{label}</ThemedText>
          </Pressable>
        ))}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    width: "100%",
    minHeight: 64,
    paddingHorizontal: 20,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: "rgba(128,128,128,0.2)",
    backgroundColor: "rgba(255,255,255,0.88)",
    
  },
  logo: {
    justifyContent: "center",
  },
  logoText: {
    color: "#208AEF",
    fontWeight: "800",
  },
  actions: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
  },
  actionButton: {
    minWidth: 48,
    alignItems: "center",
    justifyContent: "center",
    gap: 3,
    paddingVertical: 7,
    paddingHorizontal: 5,
    borderRadius: 12,
  },
  actionLabel: {
    fontSize: 10,
    color: "#737373",
  },
  pressed: {
    backgroundColor: "rgba(32,138,239,0.1)",
    opacity: 0.75,
  },
  image: {
    width: 60,
    height: 60,
  },
});
