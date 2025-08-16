# Health Symptom Checker

A modern, AI-powered health symptom checker built with Next.js, TypeScript, and Tailwind CSS. This application helps users analyze their symptoms and get AI-powered insights about possible health conditions.

## 🚀 Features

- **Comprehensive Symptom Library**: 40+ symptoms organized into 7 categories
- **AI-Powered Analysis**: Intelligent symptom analysis with severity assessment
- **Clean, Modern UI**: Beautiful, responsive design with Tailwind CSS
- **Contextual Results**: Smart analysis based on symptom combinations
- **Medical Disclaimers**: Important health warnings and recommendations
- **Mobile Responsive**: Works perfectly on all device sizes

## 🏗️ Tech Stack

- **Frontend**: Next.js 15 with App Router
- **Language**: TypeScript
- **Styling**: Tailwind CSS 4
- **Icons**: Lucide React
- **State Management**: React Hooks
- **AI Integration**: Hugging Face Inference API (configurable)

## 📋 Prerequisites

- Node.js 18+ 
- npm or yarn package manager

## 🛠️ Installation

1. **Clone the repository**
   ```bash
   git clone <your-repo-url>
   cd symptom-checker
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Run the development server**
   ```bash
   npm run dev
   ```

4. **Open your browser**
   Navigate to [http://localhost:3000](http://localhost:3000)

## 🔧 Configuration

### AI API Setup (Optional)

To use real AI analysis instead of the built-in symptom analyzer:

1. **Get a Hugging Face API token**
   - Visit [Hugging Face](https://huggingface.co/)
   - Create an account and get your API token
   - Update the token in `app/components/SymptomAnalyzer.tsx`

2. **Configure the API**
   ```typescript
   // In SymptomAnalyzer.tsx
   'Authorization': 'Bearer YOUR_ACTUAL_TOKEN_HERE'
   ```

## 📱 Usage

### 1. Symptom Selection
- Browse through 7 symptom categories
- Select multiple symptoms that apply to you
- View selected symptoms in real-time

### 2. AI Analysis
- Click "Start AI Analysis" button
- Wait for the AI to process your symptoms
- Get comprehensive health insights

### 3. Results Review
- **Severity Assessment**: Low/Medium/High risk levels
- **Possible Conditions**: AI-suggested health conditions
- **Recommendations**: Actionable health advice
- **Medical Disclaimers**: Important safety information

## 🏥 Symptom Categories

1. **General**: Fever, fatigue, headache, nausea, dizziness
2. **Respiratory**: Cough, shortness of breath, chest pain, sore throat
3. **Digestive**: Abdominal pain, diarrhea, constipation, bloating
4. **Neurological**: Memory loss, confusion, numbness, seizures
5. **Musculoskeletal**: Joint pain, muscle weakness, back pain, swelling
6. **Skin**: Rash, itching, bruising, hair loss
7. **Urinary**: Frequent urination, painful urination, blood in urine

## ⚠️ Important Disclaimers

- **Educational Purpose Only**: This application is for informational purposes
- **Not Medical Advice**: Always consult healthcare professionals
- **Emergency Situations**: Seek immediate medical attention for severe symptoms
- **Symptom Tracking**: Use as a tool to track and discuss symptoms with doctors

## 🚨 When to Seek Medical Attention

Seek immediate medical care if you experience:
- Severe or worsening symptoms
- Difficulty breathing or chest pain
- Severe abdominal pain
- Confusion or altered mental state
- High fever that doesn't respond to treatment

## 🧪 Development

### Project Structure
```
symptom-checker/
├── app/
│   ├── components/
│   │   ├── SymptomAnalyzer.tsx    # AI analysis component
│   │   └── ResultsDisplay.tsx     # Results display component
│   ├── layout.tsx                 # App layout
│   ├── page.tsx                   # Main page
│   └── globals.css               # Global styles
├── public/                        # Static assets
├── package.json                   # Dependencies
└── README.md                     # This file
```

### Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run start` - Start production server
- `npm run lint` - Run ESLint

### Adding New Symptoms

To add new symptoms, update the `symptoms` array in `app/page.tsx`:

```typescript
const symptoms: Symptom[] = [
  // Add new symptoms here
  { id: 'new_symptom', name: 'New Symptom', category: 'Category' },
  // ... existing symptoms
];
```

## 🌟 Features in Detail

### Smart Symptom Analysis
- **Context-Aware**: Analyzes symptom combinations for better accuracy
- **Severity Assessment**: Provides risk levels based on symptom patterns
- **Personalized Recommendations**: Tailored advice based on selected symptoms

### User Experience
- **Intuitive Interface**: Easy symptom selection with checkboxes
- **Real-time Updates**: See selected symptoms as you choose them
- **Responsive Design**: Works seamlessly on desktop and mobile
- **Accessibility**: Keyboard navigation and screen reader support

### Data Safety
- **No Data Storage**: Symptoms are not stored or transmitted
- **Privacy First**: All analysis happens locally or through secure APIs
- **Medical Compliance**: Includes appropriate medical disclaimers

## 🔮 Future Enhancements

- [ ] User accounts and symptom history
- [ ] Integration with health tracking apps
- [ ] More sophisticated AI models
- [ ] Multi-language support
- [ ] Symptom severity scoring
- [ ] Integration with telemedicine platforms

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🆘 Support

If you encounter any issues or have questions:

1. Check the [Issues](https://github.com/your-repo/issues) page
2. Create a new issue with detailed information
3. Include your browser, OS, and steps to reproduce

## 🙏 Acknowledgments

- Medical professionals for symptom categorization
- Open source community for amazing tools
- Users for feedback and suggestions

---

**Remember**: This application is for educational purposes only. Always consult with qualified healthcare professionals for medical advice and treatment.
