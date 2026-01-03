//app/ register/ step3.tsx



import React, { useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Alert,
  Modal,
  Image,
} from "react-native";
import { useRegister } from "../../context/RegisterContext";
import { useRouter } from "expo-router";
import { StepIndicator } from "../../components/StepIndicator";
// import { GovInput } from "../../components/GovInput";
import { Card } from "../../components/Card";

const steps = ["Details", "Verify", "Review", "Done"];

export default function Step3() {
  const { data, setData } = useRegister();
  const router = useRouter();
  const [editing, setEditing] = useState(false);
  const [loading, setLoading] = useState(false);
  const [successModal, setSuccessModal] = useState(false);
  const [errorModal, setErrorModal] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");

  const steps = ["Personal Info", "Contact Details", "Confirm"];

  const [form, setForm] = useState({
    full_name: data.full_name || "",
    age: data.age || "",
    gender: data.gender || "",
    state: data.state || "",
    address: data.address || "",
    guardian_name: data.guardian_name || "",
    relation: data.relation || "",
  });

  const handleConfirm = async () => {
    try {
      setLoading(true);

      const payload = new FormData();

      payload.append("user_phone", data.user_phone || "");
      payload.append("parent_phone", data.parent_phone || "");
      payload.append("full_name", form.full_name || "");
      payload.append("age", String(form.age || ""));
      payload.append("gender", form.gender || "");
      payload.append("state", form.state || "");
      payload.append("address", form.address || "");
      payload.append("guardian_name", form.guardian_name || "");
      payload.append("relation", form.relation || "");

      if (data.photo) {
        const blob = await fetch(data.photo).then((r) => r.blob());
        payload.append("photo", blob, "photo.jpg");
      }

      const res = await fetch("http://127.0.0.1:8000/api/users/register/", {
        method: "POST",
        body: payload,
      });

      const json = await res.json();

      if (!res.ok) {
        setErrorMsg(json?.error || "Registration failed");
        setErrorModal(true);
        return;
      }

      setData((prev) => ({
        ...prev,
        user_id: json.user_id,
      }));

      setSuccessModal(true);
    } catch {
      setErrorMsg("Unexpected error occurred");
      setErrorModal(true);
    } finally {
      setLoading(false);
    }
  };

  return (
    <ScrollView contentContainerStyle={styles.page}>
      {/* STEP INDICATOR */}
      <View style={styles.stepWrap}>
        <StepIndicator steps={steps} currentStep={2} />
      </View>

      {/* CARD */}
      <View style={styles.cardWrapper}>
        <View style={styles.cardInner}>
          <Card>
            <Text style={styles.heading}>Confirm Your Details</Text>

            {data.photo && (
              <View style={styles.photoWrap}>
                <Image source={{ uri: data.photo }} style={styles.photo} />
              </View>
            )}

            {/* DETAILS */}
            <InfoRow label="Full Name" value={form.full_name} />
            <InfoRow label="Age" value={form.age} />
            <InfoRow label="Gender" value={form.gender} />
            <InfoRow label="State" value={form.state} />
            <InfoRow label="Address" value={form.address} />
            <InfoRow label="Guardian" value={form.guardian_name} />
            <InfoRow label="Relation" value={form.relation} />
            <InfoRow label="User Phone" value={data.user_phone} />
            <InfoRow label="Parent Phone" value={data.parent_phone} />

            {/* FOOTER */}
            <View style={styles.footer}>
              <TouchableOpacity
                style={styles.btnSecondary}
                onPress={() => router.back()}
              >
                <Text
                  style={styles.btnSecondaryText}
                  onPress={() => router.replace("./step1")}
                >
                  Edit
                </Text>
              </TouchableOpacity>

              <TouchableOpacity
                style={[styles.btnPrimary, loading && styles.disabledBtn]}
                onPress={handleConfirm}
                disabled={loading}
              >
                {loading ? (
                  <Text style={styles.btnPrimaryText}>Processing...</Text>
                ) : (
                  <Text style={styles.btnPrimaryText}>Confirm</Text>
                )}
              </TouchableOpacity>
            </View>
          </Card>
        </View>
      </View>
      {/* SUCCESS MODAL */}
      <Modal visible={successModal} transparent animationType="fade">
        <View style={styles.modalOverlay}>
          <View style={styles.modalCard}>
            <Text style={styles.modalTitle}>Registration Successful 🎉</Text>
            <Text style={styles.modalText}>
              Your APSRTC travel pass has been generated successfully.
            </Text>

            <TouchableOpacity
              style={styles.btnPrimary}
              onPress={() => {
                setSuccessModal(false);
                router.push("./step4");
              }}
            >
              <Text style={styles.btnPrimaryText}>Download Pass</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>
      {/* ERROR MODAL */}
      <Modal visible={errorModal} transparent animationType="fade">
        <View style={styles.modalOverlay}>
          <View style={styles.modalCard}>
            <Text style={styles.modalTitle}>Registration Failed</Text>
            <Text style={styles.modalText}>{errorMsg}</Text>

            <TouchableOpacity
              style={styles.btnSecondary}
              onPress={() => {
                setErrorModal(false);
                router.replace("/welcome");
              }}
            >
              <Text style={styles.btnSecondaryText}>Go Back</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>
    </ScrollView>
  );
}

/* 🔹 SMALL FIELD WRAPPER */
function Field({ label, children }: { label: string; children: any }) {
  return (
    <View style={styles.fieldRow}>
      <Text style={styles.label}>{label}</Text>
      {children}
    </View>
  );
}
function InfoRow({ label, value }: { label: string; value: any }) {
  return (
    <View style={styles.fieldRow}>
      <Text style={styles.label}>{label}</Text>
      <Text style={styles.colon}>:</Text>
      <Text style={styles.value}>{value || "-"}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  disabledBtn: {
    opacity: 0.6,
  },

  modalOverlay: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.45)",
    justifyContent: "center",
    alignItems: "center",
    padding: 24,
  },

  modalCard: {
    width: "100%",
    maxWidth: 380,
    backgroundColor: "#FFFFFF",
    borderRadius: 16,
    padding: 24,
    alignItems: "center",
  },

  modalTitle: {
    fontSize: 18,
    fontWeight: "600",
    marginBottom: 10,
    color: "#111827",
  },

  modalText: {
    fontSize: 14,
    color: "#6B7280",
    textAlign: "center",
    marginBottom: 20,
  },

  page: {
    flexGrow: 1,
    backgroundColor: "#F3F4F6",
    paddingVertical: 24,
  },

  stepWrap: {
    marginBottom: 20,
    alignItems: "center",
  },

  cardWrapper: {
    alignItems: "center",
    paddingHorizontal: 24,
  },

  cardInner: {
    width: "100%",
    maxWidth: 900, // SAME as Step1 & Step2
  },

  heading: {
    fontSize: 20,
    fontWeight: "600",
    textAlign: "center",
    color: "#111827",
    marginBottom: 20,
  },

  photoWrap: {
    alignItems: "center",
    marginBottom: 20,
  },

  photo: {
    width: 110,
    height: 110,
    borderRadius: 55,
  },

  fieldRow: {
    flexDirection: "row",
    alignItems: "flex-start",
    paddingVertical: 10,
    paddingHorizontal: 12,
    marginBottom: 12,
    backgroundColor: "#FFFFFF",
    borderRadius: 10,
    borderWidth: 1,
    borderColor: "#E5E7EB",
  },

  label: {
    width: 130,
    fontSize: 14,
    fontWeight: "500",
    color: "#374151",
  },

  colon: {
    marginHorizontal: 4,
    fontSize: 14,
    fontWeight: "600",
    color: "#374151",
  },

  value: {
    flex: 1,
    fontSize: 14,
    fontWeight: "500",
    color: "#111827",
    lineHeight: 20,
  },

  footer: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginTop: 28,
  },

  btnPrimary: {
    backgroundColor: "#4F46E5",
    paddingVertical: 12,
    paddingHorizontal: 30,
    borderRadius: 999,
  },

  btnPrimaryText: {
    color: "#FFFFFF",
    fontSize: 14,
    fontWeight: "600",
  },

  btnSecondary: {
    backgroundColor: "#E5E7EB",
    paddingVertical: 12,
    paddingHorizontal: 28,
    borderRadius: 999,
  },

  btnSecondaryText: {
    color: "#374151",
    fontSize: 14,
    fontWeight: "500",
  },
});