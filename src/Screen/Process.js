import React, { useOptimistic } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  SafeAreaView,
  StatusBar,
} from 'react-native';
import LinearGradient from 'react-native-linear-gradient';

// You'll need to install react-native-vector-icons for icons
// npm install react-native-vector-icons
import Icon from 'react-native-vector-icons/MaterialIcons';
import FeatherIcon from 'react-native-vector-icons/Feather';

const Process = ({ navigation }) => {
  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor="#f5f2e8" />
      
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity 
          style={styles.backButton}
          onPress={() => navigation.goBack()}
        >
          <Icon name="arrow-back" size={24} color="#333" />
        </TouchableOpacity>
        <View style={styles.headerTextContainer}>
          <Text style={styles.headerTitle}>How VedAI Works</Text>
          <Text style={styles.headerSubtitle}>Learn to use the app effectively</Text>
        </View>
      </View>

      <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>
        {/* Hero Section with Gradient */}
        <LinearGradient
          colors={['#FF8C42', '#FFB347', '#FFD700']}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
          style={styles.heroSection}
        >
          <Text style={styles.heroTitle}>Bridge Ancient & Modern</Text>
          <Text style={styles.heroDescription}>
            VedAI connects 3,000-year-old Vedic mathematical techniques with contemporary learning. 
            Discover how ancient sages solved complex calculations with elegant methods.
          </Text>
        </LinearGradient>

        {/* Steps Section */}
        <View style={styles.stepsContainer}>
          {/* Step 1 */}
          <View style={styles.stepCard}>
            <View style={styles.stepHeader}>
              <View style={styles.stepIconContainer}>
                <FeatherIcon name="upload" size={24} color="#FF8C42" />
              </View>
              <View style={styles.stepContent}>
                <View style={styles.stepNumberContainer}>
                  <Text style={styles.stepNumber}>1</Text>
                </View>
                <Text style={styles.stepTitle}>Upload or Type</Text>
              </View>
            </View>
            <Text style={styles.stepDescription}>
              Choose to either upload an image of Vedic text/formula or type your question directly.
            </Text>
            <Text style={styles.stepNote}>
              Supports clear images of manuscripts, textbooks, or handwritten formulas. 
              For text, be specific about the Vedic method you want to learn.
            </Text>
          </View>

          {/* Step 2 */}
          <View style={styles.stepCard}>
            <View style={styles.stepHeader}>
              <View style={styles.stepIconContainer}>
                <FeatherIcon name="search" size={24} color="#FF8C42" />
              </View>
              <View style={styles.stepContent}>
                <View style={styles.stepNumberContainer}>
                  <Text style={styles.stepNumber}>2</Text>
                </View>
                <Text style={styles.stepTitle}>VedAI Translates & Searches</Text>
              </View>
            </View>
            <Text style={styles.stepDescription}>
              Our AI translates Sanskrit sutras and searches through vast Vedic mathematical databases.
            </Text>
          </View>

          {/* Step 3 */}
          <View style={styles.stepCard}>
            <View style={styles.stepHeader}>
              <View style={styles.stepIconContainer}>
                <FeatherIcon name="book-open" size={24} color="#FF8C42" />
              </View>
              <View style={styles.stepContent}>
                <View style={styles.stepNumberContainer}>
                  <Text style={styles.stepNumber}>3</Text>
                </View>
                <Text style={styles.stepTitle}>Get Explanation & Formula</Text>
              </View>
            </View>
            <Text style={styles.stepDescription}>
              Receive detailed step-by-step explanation with modern mathematical equivalent and examples.
            </Text>
            <Text style={styles.stepNote}>
              Learn the traditional method, understand the logic, and see how it connects to modern 
              mathematics with practical examples.
            </Text>
          </View>
        </View>

        {/* Example Flow Section */}
        <View style={styles.exampleSection}>
          <Text style={styles.sectionTitle}>Example Flow</Text>
          
          {/* User Input */}
          <View style={styles.exampleCard}>
            <View style={styles.userInputHeader}>
              <View style={styles.userAvatar}>
                <Text style={styles.avatarText}>Q</Text>
              </View>
              <View>
                <Text style={styles.inputLabel}>User Input (Text):</Text>
                <Text style={styles.inputText}>"How to find square of 45 using Vedic method?"</Text>
              </View>
            </View>
          </View>

          {/* VedAI Output */}
          <View style={styles.outputCard}>
            <View style={styles.outputHeader}>
              <View style={styles.aiAvatar}>
                <Text style={styles.avatarText}>A</Text>
              </View>
              <Text style={styles.outputLabel}>VedAI Output:</Text>
            </View>
            
            <View style={styles.outputContent}>
              <Text style={styles.sutraText}>
                <Text style={styles.bold}>Sutra:</Text> "Ekadhikena Purvena" → "By one more than the previous one"
              </Text>
              
              <Text style={styles.stepsText}>
                <Text style={styles.bold}>Steps:</Text> 4 × 5 = 20, add 25 → 2025
              </Text>
              
              <Text style={styles.formulaText}>
                <Text style={styles.bold}>Modern Formula:</Text> (10a + b)² = a(a+1)×100 + b²
              </Text>
            </View>
          </View>
        </View>

        {/* Pro Tips Section */}
        <View style={styles.proTipsSection}>
          <Text style={styles.sectionTitle}>Pro Tips</Text>
          
          <View style={styles.tipItem}>
            <View style={styles.tipIcon}>
              <Text style={styles.tipIconText}>💡</Text>
            </View>
            <Text style={styles.tipText}>
              Ask specific questions like "square of 67" rather than just "Vedic math"
            </Text>
          </View>

          <View style={styles.tipItem}>
            <View style={styles.tipIcon}>
              <Text style={styles.tipIconText}>📷</Text>
            </View>
            <Text style={styles.tipText}>
              For images, ensure text is clear and well-lit for better recognition
            </Text>
          </View>

          <View style={styles.tipItem}>
            <View style={styles.tipIcon}>
              <Text style={styles.tipIconText}>🌐</Text>
            </View>
            <Text style={styles.tipText}>
              You can input queries in English, Hindi, or Sanskrit
            </Text>
          </View>

          <View style={styles.tipItem}>
            <View style={styles.tipIcon}>
              <Text style={styles.tipIconText}>🔍</Text>
            </View>
            <Text style={styles.tipText}>
              Explore related sutras to deepen your understanding
            </Text>
          </View>
        </View>

        {/* Action Buttons */}
        <View style={styles.actionButtons}>
          <TouchableOpacity style={styles.primaryButton} onPress={()=>{ navigation.navigate('Imageinput')}}>
            <Text style={styles.primaryButtonText}>Try VedAI Now</Text>
          </TouchableOpacity>
          
          <TouchableOpacity style={styles.secondaryButton}>
            <Text style={styles.secondaryButtonText}>Learn More</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>  
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f2e8',
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingVertical: 15,
    backgroundColor: '#f5f2e8',
  },
  backButton: {
    marginRight: 15,
  },
  headerTextContainer: {
    flex: 1,
  },
  headerTitle: {
    fontSize: 20,
    fontWeight: '600',
    color: '#333',
    marginBottom: 2,
  },
  headerSubtitle: {
    fontSize: 14,
    color: '#666',
  },
  scrollView: {
    flex: 1,
  },
  heroSection: {
    margin: 20,
    padding: 24,
    borderRadius: 16,
    marginBottom: 30,
  },
  heroTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: 'white',
    marginBottom: 12,
  },
  heroDescription: {
    fontSize: 16,
    color: 'white',
    lineHeight: 24,
    opacity: 0.95,
  },
  stepsContainer: {
    paddingHorizontal: 20,
  },
  stepCard: {
    backgroundColor: 'white',
    borderRadius: 16,
    padding: 20,
    marginBottom: 16,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 4,
  },
  stepHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
  },
  stepIconContainer: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: '#fff3e6',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 11,
  },
  stepContent: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
  },
  stepNumberContainer: {
    width: 24,
    height: 24,
    borderRadius: 12,
    backgroundColor: '#FF8C42',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 10,
  },
  stepNumber: {
    color: 'white',
    fontSize: 14,
    fontWeight: 'bold',
  },
  stepTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#333',
  },
  stepDescription: {
    fontSize: 16,
    color: '#333',
    lineHeight: 22,
    marginBottom: 8,
  },
  stepNote: {
    fontSize: 14,
    color: '#666',
    lineHeight: 20,
  },
  exampleSection: {
    paddingHorizontal: 20,
    marginTop: 20,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: '600',
    color: '#333',
    marginBottom: 16,
  },
  exampleCard: {
    backgroundColor: 'white',
    borderRadius: 12,
    padding: 16,
    marginBottom: 12,
  },
  userInputHeader: {
    flexDirection: 'row',
    alignItems: 'flex-start',
  },
  userAvatar: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: '#FF8C42',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
  },
  avatarText: {
    color: 'white',
    fontSize: 16,
    fontWeight: 'bold',
  },
  inputLabel: {
    fontSize: 14,
    fontWeight: '600',
    color: '#666',
    marginBottom: 4,
  },
  inputText: {
    fontSize: 16,
    color: '#333',
    fontStyle: 'italic',
  },
  outputCard: {
    backgroundColor: '#f8f9fa',
    borderRadius: 12,
    padding: 16,
    marginBottom: 20,
  },
  outputHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
  },
  aiAvatar: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: '#4a90e2',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
  },
  outputLabel: {
    fontSize: 16,
    fontWeight: '600',
    color: '#333',
  },
  outputContent: {
    marginLeft: 44,
  },
  sutraText: {
    fontSize: 14,
    color: '#333',
    marginBottom: 8,
    lineHeight: 20,
  },
  stepsText: {
    fontSize: 14,
    color: '#333',
    marginBottom: 8,
    lineHeight: 20,
  },
  formulaText: {
    fontSize: 14,
    color: '#333',
    lineHeight: 20,
  },
  bold: {
    fontWeight: 'bold',
  },
  proTipsSection: {
    paddingHorizontal: 20,
    marginBottom: 30,
  },
  tipItem: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    marginBottom: 16,
  },
  tipIcon: {
    width: 32,
    height: 32,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
  },
  tipIconText: {
    fontSize: 20,
  },
  tipText: {
    flex: 1,
    fontSize: 16,
    color: '#333',
    lineHeight: 22,
  },
  actionButtons: {
    paddingHorizontal: 20,
    marginBottom: 30,
  },
  primaryButton: {
    backgroundColor: '#FF8C42',
    borderRadius: 25,
    paddingVertical: 16,
    alignItems: 'center',
    marginBottom: 12,
  },
  primaryButtonText: {
    color: 'white',
    fontSize: 18,
    fontWeight: '600',
  },
  secondaryButton: {
    backgroundColor: 'transparent',
    borderWidth: 1,
    borderColor: '#4a90e2',
    borderRadius: 25,
    paddingVertical: 16,
    alignItems: 'center',
  },
  secondaryButtonText: {
    color: '#4a90e2',
    fontSize: 18,
    fontWeight: '600',
  },
});

export default Process;