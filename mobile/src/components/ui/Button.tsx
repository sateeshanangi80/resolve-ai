import { Pressable, Text, StyleSheet, ActivityIndicator } from "react-native";

import { Colors } from "../../constants/colors";

interface ButtonProps {
  title: string;
  onPress: () => void;
  loading?: boolean;
  disabled?: boolean;
}

export default function Button({
  title,
  onPress,
  loading = false,
  disabled = false,
}: ButtonProps) {
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={title}
      disabled={loading || disabled}
      onPress={onPress}
      style={({ pressed }) => [
        styles.button,
        pressed && styles.pressed,
        (loading || disabled) && styles.disabled,
      ]}
    >
      {loading ? (
        <ActivityIndicator color={Colors.white} />
      ) : (
        <>
          <Text style={styles.text}>{title}</Text>
          <Text accessible={false} style={styles.arrow}>→</Text>
        </>
      )}
    </Pressable>
  );
}

const styles = StyleSheet.create({
  button: {
    backgroundColor: Colors.primary,
    minHeight: 56,
    paddingHorizontal: 26,
    paddingVertical: 12,
    borderRadius: 18,
    flexDirection: "row",
    gap: 14,
    boxShadow: "0 8px 18px rgba(90,54,225,0.18)",
    alignItems: "center",
    justifyContent: "center",
  },
  text: {
    color: Colors.white,
    fontSize: 16,
    fontWeight: "600",
  },
  arrow: { fontSize: 23, lineHeight: 27, color: Colors.white },
  pressed: {
    opacity: 0.8,
  },
  disabled: {
    opacity: 0.6,
  },
});
