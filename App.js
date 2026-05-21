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
  Platform // Kita tambah Platform buat handle jarak aman di Android/iOS
} from 'react-native';

export default function App() {
  // State untuk menyimpan daftar transaksi
  const [transactions, setTransactions] = useState([]);
  
  // State untuk menangkap input user
  const [ket, setKet] = useState('');
  const [nominal, setNominal] = useState('');

  // Fungsi untuk menghitung total saldo secara real-time
  const calculateBalance = () => {
    return transactions.reduce((total, item) => {
      if (item.tipe === 'masuk') {
        return total + item.nominal;
      } else {
        return total - item.nominal;
      }
    }, 0);
  };

  // Fungsi untuk menambah transaksi
  const handleAddTransaction = (type) => {
    if (!ket.trim() || !nominal.trim()) {
      Alert.alert('Eits, Tunggu Dulu!', 'Nama transaksi dan nominal wajib diisi, Bro.');
      return;
    }

    const parsedNominal = parseInt(nominal);
    if (isNaN(parsedNominal) || parsedNominal <= 0) {
      Alert.alert('Input Salah', 'Masukkan nominal angka yang valid dan lebih dari 0.');
      return;
    }

    // 🎒 SENSEI'S LOGIC HINT IMPLEMENTATION
    const newTransaction = {
      id: Date.now().toString(),
      ket: ket.trim(),
      nominal: parsedNominal,
      tipe: type 
    };

    setTransactions([newTransaction, ...transactions]);
    setKet('');
    setNominal('');
    Keyboard.dismiss();
  };

  const formatRupiah = (number) => {
    return 'Rp ' + number.toLocaleString('id-ID');
  };

  const currentBalance = calculateBalance();

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor="#EFEAE2" translucent={true} />
      
      {/* 1. Dashboard Saldo */}
      {/* Jarak di headerContainer sudah ditinggikan agar tulisan turun */}
      <View style={styles.headerContainer}>
        <Text style={styles.titleApp}>DompetKu</Text>
        <View style={styles.balanceCard}>
          <Text style={styles.labelBalance}>Total Saldo Anda</Text>
          <Text style={[
            styles.textBalance, 
            { color: currentBalance >= 0 ? '#1E6B45' : '#A93226' }
          ]}>
            {formatRupiah(currentBalance)}
          </Text>
        </View>
      </View>

      {/* 2. Input Form */}
      <View style={styles.formContainer}>
        <Text style={styles.sectionTitle}>Tambah Transaksi Baru</Text>
        
        <TextInput
          style={styles.input}
          placeholder="Nama Transaksi (e.g., Beli Kopi)"
          placeholderTextColor="#8A857C"
          value={ket}
          onChangeText={setKet}
        />

        {/* 🎒 SENSEI'S HINT: Menggunakan keyboardType="numeric" */}
        <TextInput
          style={styles.input}
          placeholder="Nominal (e.g., 20000)"
          placeholderTextColor="#8A857C"
          keyboardType="numeric" 
          value={nominal}
          onChangeText={setNominal}
        />

        <View style={styles.buttonGroup}>
          <TouchableOpacity 
            style={[styles.btn, styles.btnMasuk]} 
            onPress={() => handleAddTransaction('masuk')}
          >
            <Text style={styles.btnText}>Pemasukan</Text>
          </TouchableOpacity>

          <TouchableOpacity 
            style={[styles.btn, styles.btnKeluar]} 
            onPress={() => handleAddTransaction('keluar')}
          >
            <Text style={styles.btnText}>Pengeluaran</Text>
          </TouchableOpacity>
        </View>
      </View>

      {/* 3. Interactive List */}
      <View style={styles.listContainer}>
        <Text style={styles.sectionTitle}>Riwayat Transaksi</Text>
        
        <FlatList
          data={transactions}
          keyExtractor={(item) => item.id}
          contentContainerStyle={{ paddingBottom: 20 }}
          ListEmptyComponent={
            <View style={styles.emptyContainer}>
              <Text style={styles.emptyText}>Belum ada transaksi, Bro!</Text>
            </View>
          }
          renderItem={({ item }) => {
            const isMasuk = item.tipe === 'masuk';
            return (
              <View style={styles.cardItem}>
                <View style={styles.cardLeft}>
                  <Text style={styles.textKet}>{item.ket}</Text>
                  <Text style={[
                    styles.textBadge, 
                    { 
                      color: isMasuk ? '#2E7D32' : '#C62828',
                      backgroundColor: isMasuk ? '#D5E8D4' : '#F8CECC'
                    }
                  ]}>
                    {isMasuk ? 'Pemasukan' : 'Pengeluaran'}
                  </Text>
                </View>
                <Text style={[
                  styles.textNominalItem, 
                  { color: isMasuk ? '#2E7D32' : '#C62828' }
                ]}>
                  {isMasuk ? '+ ' : '- '}
                  {formatRupiah(item.nominal)}
                </Text>
              </View>
            );
          }}
        />
      </View>
    </SafeAreaView>
  );
}

// --- STYLING (Aman dari Error & Jarak Atas Sudah Diperbaiki) ---
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#EFEAE2', 
  },
  headerContainer: {
    paddingHorizontal: 20,
    // Menggunakan StatusBar.currentHeight untuk Android agar otomatis turun di bawah status bar, 
    // dan memberikan jarak ekstra yang aman untuk semua jenis device (iOS/Android).
    paddingTop: Platform.OS === 'android' ? (StatusBar.currentHeight || 0) + 25 : 20,
    paddingBottom: 10,
  },
  titleApp: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#3E3A35', 
    marginBottom: 15,
  },
  balanceCard: {
    backgroundColor: '#E5DEC9', 
    borderRadius: 16,
    padding: 20,
    borderWidth: 1,
    borderColor: '#D0C7AF',
  },
  labelBalance: {
    fontSize: 14,
    color: '#6E685E',
    marginBottom: 5,
    fontWeight: '600',
  },
  textBalance: {
    fontSize: 28,
    fontWeight: 'bold',
  },
  formContainer: {
    backgroundColor: '#E6DFD3', 
    marginHorizontal: 20,
    marginTop: 10,
    padding: 20,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: '#D3C9B9',
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: '#3E3A35',
    marginBottom: 12,
  },
  input: {
    backgroundColor: '#EFEAE2', 
    borderWidth: 1,
    borderColor: '#C8BEAE',
    borderRadius: 10,
    paddingHorizontal: 15,
    paddingVertical: 12,
    fontSize: 15,
    color: '#3E3A35',
    marginBottom: 12,
  },
  buttonGroup: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  btn: {
    flex: 1,
    paddingVertical: 14,
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'center',
  },
  btnMasuk: {
    backgroundColor: '#2E7D32', 
    marginRight: 8,
  },
  btnKeluar: {
    backgroundColor: '#C62828', 
    marginLeft: 8,
  },
  btnText: {
    color: '#F4EFE6', 
    fontWeight: 'bold',
    fontSize: 15,
  },
  listContainer: {
    flex: 1,
    marginHorizontal: 20,
    marginTop: 20,
  },
  cardItem: {
    backgroundColor: '#E6DFD3',
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 16,
    borderRadius: 12,
    marginBottom: 10,
    borderWidth: 1,
    borderColor: '#D3C9B9',
  },
  cardLeft: {
    flex: 1,
  },
  textKet: {
    fontSize: 16,
    fontWeight: '600',
    color: '#3E3A35',
    marginBottom: 4,
  },
  textBadge: {
    fontSize: 11,
    fontWeight: '600',
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: 6,
    alignSelf: 'flex-start',
    overflow: 'hidden',
  },
  textNominalItem: {
    fontSize: 16,
    fontWeight: 'bold',
  },
  emptyContainer: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 40,
  },
  emptyText: {
    fontSize: 15,
    color: '#8A857C',
    fontWeight: '500',
    fontStyle: 'italic',
  },
});