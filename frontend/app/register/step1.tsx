//app/ register/ step1.tsx


import React from "react";
import {
  View,
  Text,
  StyleSheet,
  Image,
  TouchableOpacity,
  TextInput,
  ScrollView,
} from "react-native";
import { Picker } from "@react-native-picker/picker";
import * as ImagePicker from "expo-image-picker";
import { useRegister } from "../../context/RegisterContext";
import { useRouter } from "expo-router";
import { Card } from "../../components/Card";
import { StepIndicator } from "../../components/StepIndicator";

export default function Step1() {
  const { data, setData } = useRegister();
  const router = useRouter();

  const steps = ["Personal Info", "Contact Details", "Confirm"];

  const pickImage = async () => {
    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      quality: 0.7,
    });

    if (!result.canceled) {
      setData({ ...data, photo: result.assets[0].uri });
    }
  };

  return (
    <ScrollView contentContainerStyle={styles.page}>
      {/* STEP INDICATOR */}
      <StepIndicator steps={steps} currentStep={0} />

      {/* CARD */}
      <View style={styles.cardWrap}>
        <Card>
          <Text style={styles.title}>Personal Information</Text>

          {/* PHOTO */}
          <View style={styles.photoWrap}>
            <TouchableOpacity style={styles.photoBox} onPress={pickImage}>
              {data.photo ? (
                <Image source={{ uri: data.photo }} style={styles.photo} />
              ) : (
                <Text style={styles.photoText}>Upload Photo</Text>
              )}
            </TouchableOpacity>
          </View>

          {/* ROW 1 */}
          <View style={styles.row}>
            <View style={styles.col}>
              <Text style={styles.label}>Full Name *</Text>
              <TextInput
                style={styles.input}
                value={data.full_name || ""}
                onChangeText={(v) => setData({ ...data, full_name: v })}
              />
            </View>

            <View style={styles.col}>
              <Text style={styles.label}>Age *</Text>
              <View style={styles.pickerBox}>
                <Picker
                  selectedValue={data.age}
                  onValueChange={(v) => setData({ ...data, age: v })}
                >
                  <Picker.Item label="Select" value={undefined} />
                  {Array.from({ length: 60 }, (_, i) => i + 1).map((age) => (
                    <Picker.Item key={age} label={`${age}`} value={age} />
                  ))}
                </Picker>
              </View>
            </View>
          </View>

          {/* ROW 2 */}
          <View style={styles.row}>
            <View style={styles.col}>
              <Text style={styles.label}>Gender *</Text>
              <View style={styles.pickerBox}>
                <Picker
                  selectedValue={data.gender}
                  onValueChange={(v) => setData({ ...data, gender: v })}
                >
                  <Picker.Item label="Select" value={undefined} />
                  <Picker.Item label="Female" value="Female" />

                  <Picker.Item label="Transgender" value="Other" />
                </Picker>
              </View>
            </View>

            <View style={styles.col}>
              <Text style={styles.label}>State *</Text>
              <View style={styles.pickerBox}>
                <Picker
                  selectedValue={data.state}
                  onValueChange={(v) => setData({ ...data, state: v })}
                >
                  <Picker.Item label="Select" value={undefined} />
                  <Picker.Item label="Andhra Pradesh" value="AP" />
                </Picker>
              </View>
            </View>
          </View>

          {/* ADDRESS */}
          <Text style={styles.label}>Address *</Text>
          <TextInput
            style={[styles.input, styles.textArea]}
            multiline
            value={data.address || ""}
            onChangeText={(v) => setData({ ...data, address: v })}
          />

          {/* GUARDIAN */}
          <Text style={styles.label}>Parent / Guardian Name *</Text>
          <TextInput
            style={styles.input}
            value={data.guardian_name || ""}
            onChangeText={(v) => setData({ ...data, guardian_name: v })}
          />

          
          {/* RELATION + AADHAAR */}
          <View style={styles.row}>
            <View style={styles.col}>
              <Text style={styles.label}>Relation *</Text>
              <View style={styles.pickerBox}>
                <Picker
                  selectedValue={data.relation}
                  onValueChange={(v) => setData({ ...data, relation: v })}
                >
                  <Picker.Item label="Select" value={undefined} />
                  <Picker.Item label="Father" value="Father" />
                  <Picker.Item label="Mother" value="Mother" />
                  <Picker.Item label="Husband" value="Husband" />
                  <Picker.Item label="Guardian" value="Guardian" />
                </Picker>
              </View>
            </View>

            <View style={styles.col}>
              <Text style={styles.label}>Aadhaar Number *</Text>
              <TextInput
                style={styles.input}
                keyboardType="numeric"
                maxLength={12}
                value={data.aadhaar_number || ""}
                onChangeText={(v) =>
                  setData({ ...data, aadhaar_number: v.replace(/[^0-9]/g, "") })
                }
                placeholder="12-digit Aadhaar"
              />
            </View>
          </View>


          {/* FOOTER */}
          <View style={styles.footer}>
            <TouchableOpacity
              style={styles.nextBtn}
              onPress={() => router.push("./step2")}
            >
              <Text style={styles.nextText}>Next</Text>
            </TouchableOpacity>
          </View>
        </Card>
      </View>
    </ScrollView>
  );
}
const styles = StyleSheet.create({
  page: {
    padding: 20,
    backgroundColor: "#F3F4F6",
  },

  cardWrap: {
    alignItems: "center",
    marginTop: 24,
  },

  title: {
    fontSize: 20,
    fontWeight: "600",
    marginBottom: 20,
    color: "#111827",
  },

  photoWrap: {
    alignItems: "center",
    marginBottom: 24,
  },

  photoBox: {
    width: 140,
    height: 140,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: "#CBD5E1",
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#F9FAFB",
  },

  photo: {
    width: 120,
    height: 120,
    borderRadius: 60,
  },

  photoText: {
    color: "#6B7280",
  },

  row: {
    flexDirection: "row",
    gap: 16,
    marginBottom: 16,
  },

  col: {
    flex: 1,
  },

  label: {
    fontSize: 13,
    fontWeight: "500",
    marginBottom: 6,
    color: "#374151",
  },

  input: {
    borderWidth: 1,
    borderColor: "#D1D5DB",
    borderRadius: 8,
    padding: 10,
    backgroundColor: "#FFF",
  },

  pickerBox: {
    borderWidth: 1,
    borderColor: "#D1D5DB",
    borderRadius: 8,
    backgroundColor: "#FFF",
    height: 48,
    justifyContent: "center",
  },

  textArea: {
    height: 90,
    textAlignVertical: "top",
  },

  footer: {
    marginTop: 32,
    alignItems: "flex-end",
  },

  nextBtn: {
    backgroundColor: "#4F46E5",
    paddingVertical: 12,
    paddingHorizontal: 36,
    borderRadius: 999,
  },

  nextText: {
    color: "#FFF",
    fontWeight: "600",
  },
});