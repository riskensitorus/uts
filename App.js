import React, { useState } from 'react';
import {
  StyleSheet,
  Text,
  View,
  TextInput,
  TouchableOpacity,
  FlatList,
  SafeAreaView,
  StatusBar,
  Keyboard,
  Alert,
  KeyboardAvoidingView,
  Platform
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';

export default function App() {
  // 🎒 CLUE LOGIKA STATE: Menggunakan struktur data array object sesuai petunjuk soal
  const [transaksi, setTransaksi] = useState([
    { id: '1', ket: 'Uang Saku', nominal: 100000, tipe: 'masuk' },
    { id: '2', ket: 'Beli Cilok', nominal: 10000, tipe: 'keluar' },
  ]);

  // State Input Handling untuk Deskripsi (ket) dan Nominal
  const [inputKet, setInputKet] = useState('');
  const [inputNominal, setInputNominal] = useState('');

  // 🎒 CLUE LOGIKA STATE: Hitung total saldo otomatis menggunakan metode reduce()
  const totalSaldo = transaksi.reduce((total, item) => {
    if (item.tipe === 'masuk') {
      return total + item.nominal;
    } else {
      return total - item.nominal;
    }
  }, 0);

  // Fungsi Tambah Transaksi
  const tambahTransaksi = (tipeTransaksi) => {
    if (!inputKet.trim() || !inputNominal.trim()) {
      Alert.alert('Input Kosong', 'Silakan isi deskripsi dan nominal terlebih dahulu.');
      return;
    }

    const nominalAngka = parseInt(inputNominal);
    if (isNaN(nominalAngka) || nominalAngka <= 0) {
      Alert.alert('Input Salah', 'Nominal transaksi harus berupa angka yang valid.');
      return;
    }

    // Membentuk data baru sesuai dengan struktur properti di petunjuk soal
    const dataBaru = {
      id: Date.now().toString(),
      ket: inputKet,          
      nominal: nominalAngka,  
      tipe: tipeTransaksi     
    };

    // Memasukkan data baru ke posisi paling atas array
    setTransaksi([dataBaru, ...transaksi]);

    // Reset Form Input
    setInputKet('');
    setInputNominal('');
    Keyboard.dismiss();
  };

  // Format mata uang Rupiah
  const formatRupiah = (angka) => {
    return 'Rp ' + angka.toLocaleString('id-ID');
  };

  // Komponen Card untuk render FlatList
  const renderItem = ({ item }) => {
    const isMasuk = item.tipe === 'masuk';

    return (
      <View style={styles.historyCard}>
        <View style={styles.cardInfo}>
          <View style={[styles.iconContainer, { backgroundColor: isMasuk ? '#D8EAD8' : '#FADBD8' }]}>
            <Ionicons 
              name={isMasuk ? "arrow-down-circle" : "arrow-up-circle"} 
              size={18} 
              color={isMasuk ? "#3B6E4C" : "#92404E"} 
            />
          </View>
          <Text style={styles.historyKet}>{item.ket}</Text>
        </View>

        {/* ✅ STYLING & LOGIKA WARNA (PENTING): Jika Pemasukan HIJAU MUTED, Jika Pengeluaran MERAH MUTED */}
        <Text style={[styles.historyNominal, { color: isMasuk ? '#3B6E4C' : '#92404E' }]}>
          {isMasuk ? '+ ' : '- '} {formatRupiah(item.nominal)}
        </Text>
      </View>
    );
  };

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor="#EADBC8" />

      <KeyboardAvoidingView 
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'} 
        style={{ flex: 1 }}
      >
        
        {/* ======================================================================
            ✅ AREA NAVIGASI ATAS YANG MENYATU (TOTAL SALDO + INPUT CATATAN)
           ====================================================================== */}
        <View style={styles.topNavigationArea}>
          
          {/* Sektor Total Saldo */}
          <View style={styles.saldoContainer}>
            <Text style={styles.headerSubtitle}>Total Saldo Kampus</Text>
            <Text style={styles.headerBalance}>{formatRupiah(totalSaldo)}</Text>
          </View>

          {/* Sektor Input Catatan Transaksi Baru (Gabung ke atas) */}
          <View style={styles.formInsideHeader}>
            <TextInput
              style={styles.inputField}
              placeholder="Deskripsi transaksi (Contoh: Beli Makan)"
              placeholderTextColor="#A89F91"
              value={inputKet}
              onChangeText={setInputKet}
            />

            <TextInput
              style={styles.inputField}
              placeholder="Nominal (Contoh: 50000)"
              placeholderTextColor="#A89F91"
              keyboardType="numeric"
              value={inputNominal}
              onChangeText={setInputNominal}
            />

            {/* 2 Tombol Aksi */}
            <View style={styles.buttonGroup}>
              <TouchableOpacity 
                style={[styles.actionButton, styles.bgMasuk]} 
                onPress={() => tambahTransaksi('masuk')}
                activeOpacity={0.8}
              >
                <Ionicons name="add-outline" size={16} color="#FAF6F0" style={styles.btnIcon} />
                <Text style={styles.buttonText}>Pemasukan</Text>
              </TouchableOpacity>

              <TouchableOpacity 
                style={[styles.actionButton, styles.bgKeluar]} 
                onPress={() => tambahTransaksi('keluar')}
                activeOpacity={0.8}
              >
                <Ionicons name="remove-outline" size={16} color="#FAF6F0" style={styles.btnIcon} />
                <Text style={styles.buttonText}>Pengeluaran</Text>
              </TouchableOpacity>
            </View>
          </View>

        </View>

        {/* ======================================================================
            ✅ AREA RIWAYAT TRANSAKSI (MENGALIR DI BAWAH PANEL NAVIGASI ATAS)
           ====================================================================== */}
        <View style={styles.historySection}>
          <Text style={styles.sectionTitle}>Riwayat Transaksi</Text>
          <FlatList
            data={transaksi}
            keyExtractor={(item) => item.id}
            renderItem={renderItem}
            showsVerticalScrollIndicator={false}
            contentContainerStyle={{ paddingBottom: 20 }}
            ListEmptyComponent={
              <View style={styles.emptyStateContainer}>
                <Ionicons name="receipt-outline" size={40} color="#BCB0A1" />
                <Text style={styles.emptyStateText}>Belum ada riwayat keuangan.</Text>
              </View>
            }
          />
        </View>

      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

// --- 🎨 DETAIL STYLING PREMIUM PASTEL (PANEL ATAS MENYATU) ---
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FAF6F0', // Warna dasar aplikasi: Cream lembut
  },
  topNavigationArea: {
    backgroundColor: '#EADBC8', // Warna dasar panel atas yang digabung
    paddingTop: 50,             // Jarak dari notch layar atas
    paddingHorizontal: 16,
    paddingBottom: 24,          // Jarak bawah panel navigasi ke riwayat list
    borderBottomLeftRadius: 28, // Lengkungan di bawah panel agar estetik
    borderBottomRightRadius: 28,
    borderBottomWidth: 1,
    borderColor: '#DAC0A3',
    elevation: 4,               // Memberikan efek bayangan di bawah panel navigasi
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.05,
    shadowRadius: 6,
  },
  saldoContainer: {
    alignItems: 'center',
    marginBottom: 20,           // Jarak dari teks saldo ke kolom input di bawahnya
  },
  headerSubtitle: {
    color: '#8A7A6B', 
    fontSize: 12,
    fontWeight: '600',
    textTransform: 'uppercase',
    letterSpacing: 1.5,
    marginBottom: 4,
  },
  headerBalance: {
    color: '#4A3E3D', 
    fontSize: 34,               
    fontWeight: '800',
  },
  formInsideHeader: {
    backgroundColor: '#F5EBE0', // Kartu pembungkus input di dalam navigasi atas
    padding: 14,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: '#E3D5CA',
  },
  inputField: {
    backgroundColor: '#FAF6F0', // Input kontras pastel di dalam header
    borderRadius: 10,
    paddingHorizontal: 14,
    paddingVertical: 10,
    fontSize: 14,
    color: '#4A3E3D',
    marginBottom: 10,
    borderWidth: 1,
    borderColor: '#E3D5CA',
  },
  buttonGroup: {
    flexDirection: 'row',
    gap: 12,
  },
  actionButton: {
    flex: 1,
    flexDirection: 'row',
    paddingVertical: 12,
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'center',
  },
  bgMasuk: {
    backgroundColor: '#4D7C5D', // Hijau Sage Muted
  },
  bgKeluar: {
    backgroundColor: '#A64B55', // Merah Terracotta Muted
  },
  btnIcon: {
    marginRight: 4,
  },
  buttonText: {
    color: '#FAF6F0',
    fontWeight: '700',
    fontSize: 14,
  },
  /* --- SEKTOR RIWAYAT TRANSAKSI DI BAWAH PANEL --- */
  historySection: {
    flex: 1,
    marginHorizontal: 16,
    marginTop: 20,
  },
  sectionTitle: {
    fontSize: 13,
    fontWeight: '700',
    color: '#655546', 
    marginBottom: 12,
    textTransform: 'uppercase',
    letterSpacing: 0.5,
  },
  historyCard: {
    backgroundColor: '#F5EBE0', 
    paddingVertical: 12,
    paddingHorizontal: 14,
    borderRadius: 12,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 8,
    borderWidth: 1,
    borderColor: '#E3D5CA',
  },
  cardInfo: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  iconContainer: {
    padding: 6,
    borderRadius: 8,
    marginRight: 12,
  },
  historyKet: {
    fontSize: 14,
    fontWeight: '600',
    color: '#4A3E3D',
    flex: 1,
  },
  historyNominal: {
    fontSize: 14,
    fontWeight: '700',
  },
  emptyStateContainer: {
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 60,
    gap: 6,
  },
  emptyStateText: {
    color: '#BCB0A1',
    fontSize: 13,
  },
});