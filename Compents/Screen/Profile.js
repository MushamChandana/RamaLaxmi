import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
} from 'react-native';

import Icon from 'react-native-vector-icons/MaterialCommunityIcons';

const ProfileScreen = ({navigation}) => {
  return (
    <View style={styles.container}>

      {/* HEADER */}
      <View style={styles.header}>
        <TouchableOpacity            
         onPress={() => navigation.goBack()}
>
          <Icon name="arrow-left" size={28} color="#fff" />
        </TouchableOpacity>

        <View style={styles.profileRow}>
          <View style={styles.avatar}>
            <Icon name="account-outline" size={22} color="#000" />
          </View>

          <Text style={styles.headerTitle}>
            Chandana Musham
          </Text>
        </View>
      </View>

      {/* TABS */}
      <View style={styles.tabs}>
        <Text style={styles.activeTab}>INFO</Text>
        <Text style={styles.tab}>COURSES</Text>
        <Text style={styles.tab}>PERFORMANCE</Text>
        <Text style={styles.tab}>PAYMENTS</Text>
      </View>

      <ScrollView>

        {/* SECTION 1 */}
        <View style={styles.section}>

          <View style={styles.sectionHeader}>
            <View style={styles.sectionLeft}>
              <View style={styles.numberCircle}>
                <Text style={styles.numberText}>1</Text>
              </View>

              <Text style={styles.sectionTitle}>
                Basic Information
              </Text>
            </View>

            <View style={styles.editRow}>
              <Icon name="pencil" size={20} color="#2196F3" />
              <Text style={styles.editText}>Edit</Text>
              <Icon name="chevron-up" size={24} />
            </View>
          </View>

          {/* INFO ITEMS */}

          <View style={styles.infoItem}>
            <Icon name="account-outline" size={24} color="#777" />
            <View style={styles.infoText}>
              <Text style={styles.label}>Name</Text>
              <Text style={styles.value}>
                Chandana Musham
              </Text>
            </View>
          </View>

          <View style={styles.infoItem}>
            <Icon name="pound" size={24} color="#777" />
            <View style={styles.infoText}>
              <Text style={styles.label}>Mobile Number</Text>
              <Text style={styles.value}>
                919505955908
              </Text>
            </View>
          </View>

          <View style={styles.infoItem}>
            <Icon name="email-outline" size={24} color="#777" />
            <View style={styles.infoText}>
              <Text style={styles.label}>Email</Text>
              <Text style={styles.value}>
                musham.chandana@gmail.com
              </Text>
            </View>
          </View>

          <View style={styles.infoItem}>
            <Icon name="information-outline" size={24} color="#777" />
            <View style={styles.infoText}>
              <Text style={styles.label}>About</Text>
              <View style={styles.dashedLine} />
            </View>
          </View>

          <View style={styles.infoItem}>
            <Icon name="square-edit-outline" size={24} color="#777" />
            <View style={styles.infoText}>
              <Text style={styles.label}>Roll Number</Text>
              <View style={styles.dashedLine} />
            </View>
          </View>

          <View style={styles.infoItem}>
            <Icon name="calendar-month-outline" size={24} color="#777" />
            <View style={styles.infoText}>
              <Text style={styles.label}>Date of Joining</Text>
              <View style={styles.dashedLine} />
            </View>
          </View>

        </View>

        {/* OTHER SECTIONS */}

        {[
          'Personal Details',
          'Address',
          'Educational Details',
          'Whats Your Expectation to Fulfill by My Education Platform Apps',
        ].map((item, index) => (
          <TouchableOpacity
            key={index}
            style={styles.collapsedSection}
          >
            <View style={styles.sectionLeft}>
              <View style={styles.numberCircle}>
                <Text style={styles.numberText}>
                  {index + 2}
                </Text>
              </View>

              <Text style={styles.sectionTitle}>
                {item}
              </Text>
            </View>

            <Icon
              name="chevron-down"
              size={24}
              color="#000"
            />
          </TouchableOpacity>
        ))}

      </ScrollView>
    </View>
  );
};

export default ProfileScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F2F2F2',
  },

  header: {
    backgroundColor: '#4F46E5',
    paddingTop: 50,
    paddingHorizontal: 15,
    paddingBottom: 20,
    flexDirection: 'row',
    alignItems: 'center',
  },

  profileRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginLeft: 15,
  },

  avatar: {
    width: 38,
    height: 38,
    borderRadius: 19,
    backgroundColor: '#fff',
    justifyContent: 'center',
    alignItems: 'center',
  },

  headerTitle: {
    color: '#fff',
    fontSize: 24,
    fontWeight: 'bold',
    marginLeft: 12,
  },

  tabs: {
    flexDirection: 'row',
    backgroundColor: '#fff',
    paddingVertical: 15,
    paddingHorizontal: 15,
    justifyContent: 'space-between',
    elevation: 3,
  },

  activeTab: {
    fontWeight: 'bold',
    color: '#000',
    borderBottomWidth: 2,
    borderBottomColor: '#4F46E5',
    paddingBottom: 8,
  },

  tab: {
    color: '#555',
    fontWeight: 'bold',
  },

  section: {
    backgroundColor: '#fff',
    marginTop: 10,
    paddingVertical: 15,
  },

  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 15,
    marginBottom: 10,
  },

  sectionLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },

  numberCircle: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: '#4F46E5',
    justifyContent: 'center',
    alignItems: 'center',
  },

  numberText: {
    color: '#fff',
    fontWeight: 'bold',
  },

  sectionTitle: {
    marginLeft: 15,
    fontWeight: 'bold',
    fontSize: 22,
    color: '#333',
    flex: 1,
  },

  editRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },

  editText: {
    color: '#2196F3',
    fontWeight: 'bold',
    marginHorizontal: 5,
  },

  infoItem: {
    flexDirection: 'row',
    paddingHorizontal: 20,
    marginTop: 20,
  },

  infoText: {
    marginLeft: 15,
    flex: 1,
  },

  label: {
    color: '#777',
    fontSize: 18,
    fontWeight: '600',
  },

  value: {
    color: '#111',
    fontSize: 20,
    fontWeight: 'bold',
    marginTop: 5,
  },

  dashedLine: {
    borderBottomWidth: 1,
    borderStyle: 'dashed',
    borderColor: '#999',
    marginTop: 15,
    width: '90%',
  },

  collapsedSection: {
    backgroundColor: '#fff',
    marginTop: 10,
    padding: 18,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
});