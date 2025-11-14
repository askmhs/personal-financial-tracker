import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ScrollView } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { signOut } from 'firebase/auth';
import { auth, firestore } from '@/firebase';
import { collection, query, where, getDocs } from "firebase/firestore";
import { useRouter } from 'expo-router';

const DashboardScreen = () => {
  const [isBalanceVisible, setIsBalanceVisible] = useState(true);
  const [isExpensesVisible, setIsExpensesVisible] = useState(true);
  const [isIncomeVisible, setIsIncomeVisible] = useState(true);
  const [financialData, setFinancialData] = useState({
    balance: 'Rp 0',
    expenses: 'Rp 0',
    income: 'Rp 0',
    chartTotal: 'Rp 0',
    chartChange: '+0%',
  });
  const router = useRouter();

  const fetchData = async () => {
    try {
      const userId = auth.currentUser.uid;
      const q = query(collection(firestore, "transactions"), where("userId", "==", userId));

      const querySnapshot = await getDocs(q);
      let income = 0;
      let expenses = 0;
      querySnapshot.forEach((doc) => {
          const data = doc.data();
          if(data.type === 'income') {
              income += data.amount;
          } else {
              expenses += data.amount;
          }
      });

      const balance = income - expenses;

      setFinancialData({
          balance: `Rp ${balance.toLocaleString('id-ID')}`,
          expenses: `Rp ${expenses.toLocaleString('id-ID')}`,
          income: `Rp ${income.toLocaleString('id-ID')}`,
          chartTotal: `Rp ${balance.toLocaleString('id-ID')}`,
          chartChange: '+10%', // Placeholder
      });
    } catch (error) {
      console.error("Error fetching data: ", error);
      alert('Gagal memuat data. Silakan coba lagi.');
    }
  };

  useEffect(() => {
    if (auth.currentUser) {
      fetchData();
    }
  }, []);


  const handleLogout = () => {
    signOut(auth).then(() => {
        router.replace('/auth/login');
    }).catch(error => console.error(error));
  };

  const Card = ({ title, value, isVisible, onToggleVisibility }) => (
    <View style={styles.card}>
      <Text style={styles.cardTitle}>{title}</Text>
      <View style={styles.cardContent}>
        <Text style={styles.cardValue}>{isVisible ? value : '••••••••'}</Text>
        <TouchableOpacity onPress={onToggleVisibility}>
          <Ionicons name={isVisible ? 'eye' : 'eye-off'} size={24} color="#0d141b" />
        </TouchableOpacity>
      </View>
    </View>
  );

  return (
    <ScrollView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Ringkasan</Text>
      </View>

      <Card
        title="Saldo Saat Ini"
        value={financialData.balance}
        isVisible={isBalanceVisible}
        onToggleVisibility={() => setIsBalanceVisible(!isBalanceVisible)}
      />

      <Card
        title="Pengeluaran"
        value={financialData.expenses}
        isVisible={isExpensesVisible}
        onToggleVisibility={() => setIsExpensesVisible(!isExpensesVisible)}
      />

      <Card
        title="Pemasukan"
        value={financialData.income}
        isVisible={isIncomeVisible}
        onToggleVisibility={() => setIsIncomeVisible(!isIncomeVisible)}
      />

      <View style={styles.chartContainer}>
        <Text style={styles.sectionTitle}>Grafik</Text>
        <View style={styles.chartCard}>
            <Text style={styles.chartCardTitle}>Pengeluaran vs Pemasukan</Text>
            <Text style={styles.chartValue}>{financialData.chartTotal}</Text>
            <View style={styles.chartInfo}>
                <Text style={styles.chartLabel}>Bulan Ini</Text>
                <Text style={styles.chartPercentage}>{financialData.chartChange}</Text>
            </View>
            <View style={styles.chartPlaceholder}>
                <Text style={styles.chartPlaceholderText}>Chart will be here</Text>
            </View>
        </View>
      </View>

      <TouchableOpacity style={styles.logoutButton} onPress={handleLogout}>
        <Text style={styles.logoutButtonText}>Logout</Text>
      </TouchableOpacity>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#f8fafc',
    },
    header: {
        paddingHorizontal: 16,
        paddingTop: 40,
        paddingBottom: 10,
        backgroundColor: 'white',
        borderBottomWidth: 1,
        borderBottomColor: '#e2e8f0',
    },
    headerTitle: {
        fontSize: 22,
        fontWeight: 'bold',
        color: '#0d141b',
        textAlign: 'center',
    },
    card: {
        marginHorizontal: 16,
        marginVertical: 12,
        backgroundColor: 'white',
        borderRadius: 8,
        padding: 16,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 1 },
        shadowOpacity: 0.05,
        shadowRadius: 2,
        elevation: 2,
    },
    cardTitle: {
        fontSize: 16,
        fontWeight: '600',
        color: '#475569',
        marginBottom: 8,
    },
    cardContent: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
    },
    cardValue: {
        fontSize: 20,
        fontWeight: '700',
        color: '#1e293b',
    },
    chartContainer: {
        marginHorizontal: 16,
        marginVertical: 8,
    },
    sectionTitle: {
        fontSize: 18,
        fontWeight: 'bold',
        color: '#0d141b',
        marginBottom: 8,
    },
    chartCard: {
        backgroundColor: 'white',
        borderRadius: 8,
        padding: 16,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 1 },
        shadowOpacity: 0.05,
        shadowRadius: 2,
        elevation: 2,
    },
    chartCardTitle: {
        fontSize: 16,
        fontWeight: '600',
        color: '#475569',
    },
    chartValue: {
        fontSize: 28,
        fontWeight: 'bold',
        color: '#1e293b',
        marginTop: 4,
    },
    chartInfo: {
        flexDirection: 'row',
        alignItems: 'center',
        marginTop: 4,
    },
    chartLabel: {
        fontSize: 14,
        color: '#64748b',
    },
    chartPercentage: {
        fontSize: 14,
        fontWeight: '600',
        color: '#16a34a',
        marginLeft: 8,
    },
    chartPlaceholder: {
        height: 180,
        marginTop: 16,
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: '#f1f5f9',
        borderRadius: 8,
    },
    chartPlaceholderText: {
        color: '#94a3b8',
    },
    logoutButton: {
        margin: 16,
        padding: 12,
        backgroundColor: '#ef4444',
        borderRadius: 8,
        alignItems: 'center',
    },
    logoutButtonText: {
        color: 'white',
        fontWeight: 'bold',
    }
});

export default DashboardScreen;
