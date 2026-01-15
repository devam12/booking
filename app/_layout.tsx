import { Stack } from "expo-router";
import { StyleSheet, View } from "react-native";
import { BookingProvider } from "../context/BookingContext";

export default function RootLayout() {
  return (
    <BookingProvider>
      <View style={styles.container}>
        <Stack
          screenOptions={{
            headerShown: false,
            contentStyle: { backgroundColor: '#FFFFFF' }
          }}
        />
      </View>
    </BookingProvider>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFFFFF',
  },
});
