
import 'react-native-gesture-handler';
import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  Pressable,
  ScrollView,
  StyleSheet,
  Keyboard,
  Alert,
} from 'react-native';

import { NavigationContainer } from '@react-navigation/native';
import { createDrawerNavigator } from '@react-navigation/drawer';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import { SafeAreaProvider } from 'react-native-safe-area-context';

const Drawer = createDrawerNavigator();

function MainScreen() {
  const [hours, setHours] = useState('');
  const [rate, setRate] = useState('');
  const [taxRate, setTaxRate] = useState('');
  const [results, setResults] = useState(null);

  const calculatePay = () => {
    Keyboard.dismiss();
    setResults(null);

    if (
      hours.trim() === '' ||
      rate.trim() === '' ||
      taxRate.trim() === ''
    ) {
      Alert.alert(
        'Missing Information',
        'Please fill in all fields.'
      );
      return;
    }

    const h = Number(hours);
    const r = Number(rate);
    const t = Number(taxRate);

    if (
      !Number.isFinite(h) ||
      !Number.isFinite(r) ||
      !Number.isFinite(t) ||
      h < 0 ||
      r < 0 ||
      t < 0 ||
      t > 100
    ) {
      Alert.alert(
        'Invalid Input',
        'Please enter valid numbers. Tax must be between 0 and 100.'
      );
      return;
    }

    let pay = 0;
    let overtimePay = 0;

    if (h <= 40) {
      pay = h * r;
    } else {
      pay = 40 * r;
      overtimePay = (h - 40) * r * 1.5;
    }

    const totalPay = pay + overtimePay;
    const tax = pay * (t / 100);

    setResults({
      pay,
      overtimePay,
      totalPay,
      tax,
    });
  };

  const clearFields = () => {
    setHours('');
    setRate('');
    setTaxRate('');
    setResults(null);
  };

  return (
    <ScrollView
      style={styles.container}
      contentContainerStyle={styles.content}
      keyboardShouldPersistTaps="handled"
    >
      <Text style={styles.heading}>Pay Calculator</Text>

      <Text style={styles.subtitle}>
        Calculate your regular pay and overtime.
      </Text>

      <View style={styles.card}>
        <Text style={styles.sectionTitle}>
          Work Information
        </Text>

        <Text style={styles.label}>Hours Worked</Text>

        <TextInput
          style={styles.input}
          placeholder="Enter hours worked"
          keyboardType="decimal-pad"
          value={hours}
          onChangeText={setHours}
        />

        <Text style={styles.label}>Hourly Rate ($)</Text>

        <TextInput
          style={styles.input}
          placeholder="Enter hourly rate"
          keyboardType="decimal-pad"
          value={rate}
          onChangeText={setRate}
        />

        <Text style={styles.label}>Tax Rate (%)</Text>

        <TextInput
          style={styles.input}
          placeholder="Enter tax percentage"
          keyboardType="decimal-pad"
          value={taxRate}
          onChangeText={setTaxRate}
        />

        <Pressable
          style={styles.calculateButton}
          onPress={calculatePay}
        >
          <Text style={styles.buttonText}>
            Calculate Pay
          </Text>
        </Pressable>

        <Pressable
          style={styles.clearButton}
          onPress={clearFields}
        >
          <Text style={styles.clearText}>Clear</Text>
        </Pressable>
      </View>

      {results && (
        <View style={styles.card}>
          <Text style={styles.sectionTitle}>
            Calculation Results
          </Text>

          <Result label="Pay" value={results.pay} />

          <Result
            label="Overtime Pay"
            value={results.overtimePay}
          />

          <Result
            label="Total Pay"
            value={results.totalPay}
          />

          <Result label="Tax" value={results.tax} />
        </View>
      )}
    </ScrollView>
  );
}

function Result({ label, value }) {
  return (
    <View style={styles.resultRow}>
      <Text style={styles.resultLabel}>{label}</Text>

      <Text style={styles.resultValue}>
        ${value.toFixed(2)}
      </Text>
    </View>
  );
}

function AboutScreen({ navigation }) {
  return (
    <View style={styles.aboutContent}>
      <Text style={styles.heading}>About This App</Text>

      <Text style={styles.subtitle}>
        COMP3074 Assignment 2
      </Text>

      <View style={styles.card}>
        <Text style={styles.label}>Student Name</Text>

        <Text style={styles.studentText}>
          Syed Saim Hussain
        </Text>

        <Text style={styles.label}>Student ID</Text>

        <Text style={styles.studentText}>
         101346033
        </Text>

        <Text style={styles.label}>Application</Text>

        <Text style={styles.studentText}>
          React Native Pay Calculator
        </Text>

        <Text style={styles.label}>Course</Text>

        <Text style={styles.studentText}>
          COMP3074
        </Text>
      </View>

      <Pressable
        style={styles.calculateButton}
        onPress={() => navigation.navigate('Main')}
      >
        <Text style={styles.buttonText}>
          Back to Main
        </Text>
      </Pressable>
    </View>
  );
}

export default function App() {
  return (
    <GestureHandlerRootView style={{ flex: 1 }}>
      <SafeAreaProvider>
        <NavigationContainer>
          <Drawer.Navigator
            initialRouteName="Main"
            screenOptions={{
              headerStyle: {
                backgroundColor: '#172554',
              },
              headerTintColor: '#FFFFFF',
              headerTitleStyle: {
                fontWeight: 'bold',
              },
              drawerActiveTintColor: '#4F46E5',
              drawerActiveBackgroundColor: '#EEF2FF',
              drawerInactiveTintColor: '#334155',
              drawerStyle: {
                backgroundColor: '#FFFFFF',
                width: 280,
              },
            }}
          >
            <Drawer.Screen
              name="Main"
              component={MainScreen}
              options={{ title: 'Pay Calculator' }}
            />

            <Drawer.Screen
              name="About"
              component={AboutScreen}
              options={{ title: 'About' }}
            />
          </Drawer.Navigator>
        </NavigationContainer>
      </SafeAreaProvider>
    </GestureHandlerRootView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F1F5F9',
  },
  content: {
    padding: 20,
    paddingBottom: 50,
  },
  heading: {
    fontSize: 29,
    fontWeight: 'bold',
    color: '#172554',
    marginTop: 15,
  },
  subtitle: {
    color: '#64748B',
    fontSize: 14,
    marginTop: 7,
    marginBottom: 20,
  },
  card: {
    backgroundColor: '#FFFFFF',
    padding: 20,
    borderRadius: 15,
    marginBottom: 20,
    elevation: 3,
  },
  sectionTitle: {
    fontSize: 19,
    fontWeight: 'bold',
    color: '#172554',
    marginBottom: 15,
  },
  label: {
    fontSize: 14,
    fontWeight: '600',
    color: '#334155',
    marginBottom: 8,
    marginTop: 12,
  },
  input: {
    borderWidth: 1,
    borderColor: '#CBD5E1',
    borderRadius: 9,
    padding: 13,
    fontSize: 15,
    color: '#172554',
    backgroundColor: '#F8FAFC',
  },
  calculateButton: {
    backgroundColor: '#4F46E5',
    padding: 15,
    borderRadius: 9,
    alignItems: 'center',
    marginTop: 22,
  },
  buttonText: {
    color: '#FFFFFF',
    fontWeight: 'bold',
    fontSize: 16,
  },
  clearButton: {
    backgroundColor: '#E2E8F0',
    padding: 13,
    borderRadius: 9,
    alignItems: 'center',
    marginTop: 10,
  },
  clearText: {
    color: '#334155',
    fontWeight: 'bold',
  },
  resultRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: 13,
    borderBottomWidth: 1,
    borderBottomColor: '#E2E8F0',
  },
  resultLabel: {
    color: '#475569',
    fontSize: 15,
  },
  resultValue: {
    color: '#172554',
    fontSize: 15,
    fontWeight: 'bold',
  },
  aboutContent: {
    padding: 20,
    justifyContent: 'center',
    flex: 1,
    backgroundColor: '#F1F5F9',
  },
  studentText: {
    fontSize: 17,
    color: '#172554',
    fontWeight: 'bold',
    marginBottom: 15,
  },
});
