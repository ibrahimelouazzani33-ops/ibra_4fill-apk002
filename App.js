import React, { useState } from "react";
import {
  SafeAreaView,
  View,
  Text,
  TextInput,
  TouchableOpacity,
  ScrollView,
  StyleSheet,
} from "react-native";
import { StatusBar } from "expo-status-bar";

export default function App() {
  const [customer, setCustomer] = useState("");
  const [amount, setAmount] = useState("");
  const [paid, setPaid] = useState("");
  const [txType, setTxType] = useState("work");
  const [records, setRecords] = useState([]);

  const numericAmount = parseFloat(amount) || 0;
  const numericPaid = paid === "" ? 0 : parseFloat(paid) || 0;
  const previewShare = txType === "work" ? numericAmount * 0.5 : 0;
  const previewCredit =
    txType === "work" ? Math.max(0, numericAmount - numericPaid) : 0;

  function addRecord() {
    if (numericAmount <= 0) return;
    const name =
      txType === "withdraw" ? "عبد القيوم" : customer.trim() || "كليان عام";
    const item = {
      id: Date.now().toString(),
      type: txType,
      customer: name,
      amount: numericAmount,
      paid: txType === "work" ? numericPaid : numericAmount,
      credit: previewCredit,
      share: previewShare,
    };
    setRecords([item, ...records]);
    setCustomer("");
    setAmount("");
    setPaid("");
  }

  const totalIncome = records
    .filter((r) => r.type === "work")
    .reduce((s, r) => s + r.amount, 0);
  const totalShare = records
    .filter((r) => r.type === "work")
    .reduce((s, r) => s + r.share, 0);
  const totalWithdraw = records
    .filter((r) => r.type === "withdraw")
    .reduce((s, r) => s + r.amount, 0);
  const netShare = totalShare - totalWithdraw;

  return (
    <SafeAreaView style={styles.screen}>
      <StatusBar style="light" />
      <ScrollView contentContainerStyle={styles.container}>
        <Text style={styles.title}>IBRA 4FILL</Text>

        <View style={styles.grid}>
          <View style={styles.box}>
            <Text style={styles.label}>إجمالي المدخول</Text>
            <Text style={styles.value}>{totalIncome} د.م</Text>
          </View>
          <View style={styles.box}>
            <Text style={styles.label}>حصتي 50%</Text>
            <Text style={styles.value}>{totalShare} د.م</Text>
          </View>
          <View style={styles.box}>
            <Text style={styles.label}>مصروف عبد القيوم</Text>
            <Text style={styles.value}>{totalWithdraw} د.م</Text>
          </View>
          <View style={[styles.box, styles.boxRed]}>
            <Text style={styles.label}>الصافي المتبقي لي</Text>
            <Text style={[styles.value, styles.valGold]}>{netShare} د.م</Text>
          </View>
        </View>

        <View style={styles.card}>
          <Text style={styles.cardTitle}>تسجيل حركة جديدة</Text>

          <View style={styles.row}>
            <TouchableOpacity
              style={[styles.chip, txType === "work" && styles.chipActive]}
              onPress={() => setTxType("work")}
            >
              <Text
                style={[
                  styles.chipText,
                  txType === "work" && styles.chipTextActive,
                ]}
              >
                مدخول
              </Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={[styles.chip, txType === "withdraw" && styles.chipActive]}
              onPress={() => setTxType("withdraw")}
            >
              <Text
                style={[
                  styles.chipText,
                  txType === "withdraw" && styles.chipTextActive,
                ]}
              >
                مصروف عبد القيوم
              </Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={[styles.chip, txType === "pay" && styles.chipActive]}
              onPress={() => setTxType("pay")}
            >
              <Text
                style={[
                  styles.chipText,
                  txType === "pay" && styles.chipTextActive,
                ]}
              >
                خلاص كريدي
              </Text>
            </TouchableOpacity>
          </View>

          {txType !== "withdraw" && (
            <TextInput
              style={styles.input}
              placeholder="اسم الكليان"
              placeholderTextColor="#94A3B8"
              value={customer}
              onChangeText={setCustomer}
            />
          )}

          <TextInput
            style={styles.input}
            placeholder="المبلغ (درهم)"
            placeholderTextColor="#94A3B8"
            keyboardType="numeric"
            value={amount}
            onChangeText={setAmount}
          />

          {txType === "work" && (
            <TextInput
              style={styles.input}
              placeholder="المدفوع نقداً (اختياري)"
              placeholderTextColor="#94A3B8"
              keyboardType="numeric"
              value={paid}
              onChangeText={setPaid}
            />
          )}

          {txType === "work" && (
            <View style={styles.preview}>
              <Text style={styles.previewText}>حصتي (50%): {previewShare} د.م</Text>
              <Text style={styles.previewText}>كريدي: {previewCredit} د.م</Text>
            </View>
          )}

          <TouchableOpacity style={styles.btn} onPress={addRecord}>
            <Text style={styles.btnText}>حفظ العملية</Text>
          </TouchableOpacity>
        </View>

        <View style={styles.card}>
          <Text style={styles.cardTitle}>آخر العمليات ({records.length})</Text>
          {records.map((r) => (
            <View key={r.id} style={styles.recItem}>
              <Text style={styles.recName}>{r.customer}</Text>
              <Text style={styles.recAmt}>{r.amount} د.م</Text>
            </View>
          ))}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: "#101720" },
  container: { padding: 14, gap: 12 },
  title: { color: "#FFFFFF", fontSize: 20, fontWeight: "800", textAlign: "center" },
  grid: { flexDirection: "row", flexWrap: "wrap", justifyContent: "space-between", gap: 8 },
  box: {
    width: "48.5%",
    backgroundColor: "#161E2A",
    borderRadius: 14,
    padding: 12,
    borderRightWidth: 4,
    borderRightColor: "#FFD000",
  },
  boxRed: { borderRightColor: "#FF0022" },
  label: { color: "#E4E4E7", fontSize: 12, marginBottom: 4 },
  value: { color: "#FFFFFF", fontSize: 17, fontWeight: "800" },
  valGold: { color: "#FFD000" },
  card: {
    backgroundColor: "#161E2A",
    borderRadius: 16,
    padding: 14,
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.16)",
    gap: 10,
  },
  cardTitle: { color: "#FFFFFF", fontSize: 15, fontWeight: "800" },
  row: { flexDirection: "row", gap: 6, flexWrap: "wrap" },
  chip: {
    paddingVertical: 8,
    paddingHorizontal: 10,
    borderRadius: 10,
    backgroundColor: "#0F1722",
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.16)",
  },
  chipActive: { backgroundColor: "#FFD000", borderColor: "#FFD000" },
  chipText: { color: "#E4E4E7", fontSize: 12, fontWeight: "700" },
  chipTextActive: { color: "#101720", fontWeight: "800" },
  input: {
    backgroundColor: "#0F1722",
    color: "#FFFFFF",
    borderRadius: 12,
    paddingHorizontal: 12,
    paddingVertical: 10,
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.16)",
  },
  preview: {
    flexDirection: "row",
    justifyContent: "space-between",
    backgroundColor: "rgba(255,208,0,0.14)",
    padding: 10,
    borderRadius: 12,
  },
  previewText: { color: "#FFFFFF", fontWeight: "800", fontSize: 13 },
  btn: {
    backgroundColor: "#FFD000",
    paddingVertical: 12,
    borderRadius: 13,
    alignItems: "center",
  },
  btnText: { color: "#101720", fontWeight: "800", fontSize: 14 },
  recItem: {
    flexDirection: "row",
    justifyContent: "space-between",
    paddingVertical: 8,
    borderBottomWidth: 1,
    borderBottomColor: "rgba(255,255,255,0.1)",
  },
  recName: { color: "#FFFFFF", fontWeight: "700" },
  recAmt: { color: "#FFD000", fontWeight: "800" },
});
