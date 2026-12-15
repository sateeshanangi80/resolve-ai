import { useState, type ReactNode } from "react";
import { View, Text, TextInput, StyleSheet, type TextInputProps } from "react-native";
import { Colors } from "@/constants/colors";

interface InputProps extends TextInputProps {
  label: string;
  error?: string;
  trailing?: ReactNode;
}

export default function Input({ label, error, trailing, ...props }: InputProps) {
  const [focused, setFocused] = useState(false);
  return (
    <View style={styles.container}>
      <Text style={styles.label}>{label}</Text>
      <View style={[styles.field, focused && styles.focused, !!error && styles.invalid]}>
        <TextInput
          style={styles.input}
          placeholderTextColor="#797E96"
          accessibilityLabel={label}
          {...props}
          onFocus={event => { setFocused(true); props.onFocus?.(event); }}
          onBlur={event => { setFocused(false); props.onBlur?.(event); }}
        />
        {trailing}
      </View>
      {error ? <Text accessibilityRole="alert" style={styles.error}>{error}</Text> : null}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { marginBottom: 20 },
  label: { fontSize: 14, fontWeight: "600", color: Colors.text, marginBottom: 9 },
  field: {
    flexDirection: "row", alignItems: "center", backgroundColor: Colors.white,
    borderWidth: 1, borderColor: Colors.border, borderRadius: 15, minHeight: 56,
  },
  input: { flex: 1, paddingHorizontal: 16, paddingVertical: 14, fontSize: 16, color: Colors.text, outlineWidth: 0 },
  focused: { borderColor: Colors.primary, boxShadow: "0 0 0 3px rgba(99,60,234,0.10)" },
  invalid: { borderColor: Colors.error },
  error: { color: Colors.error, fontSize: 13, marginTop: 6 },
});
