import { useState } from 'react';
import './App.css';
import { 
  Box, 
  Button, 
  CircularProgress, 
  Container, 
  FormControl, 
  InputLabel, 
  MenuItem, 
  Select, 
  TextField, 
  Typography 
} from '@mui/material';
import axios from 'axios';

function App() {
  const [emailContent, setEmailContent] = useState('');
  const [tone, setTone] = useState('');
  const [generatedReply, setGeneratedReply] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  // Handles sending the input content and tone to your Spring Boot backend
  const handleSubmit = async () => {
    setLoading(true);
    setError('');
    try {
      // Make sure this URL matches your local Spring Boot controller endpoint
      const response = await axios.post('http://localhost:8080/api/email/generate', {
        emailContent,
        tone
      });
      
      // The backend returns either a plain string or an object depending on your exact Spring Boot setup
      setGeneratedReply(typeof response.data === 'string' ? response.data : JSON.stringify(response.data));
    } catch (err) {
      setError('Failed to generate email reply. Please ensure your Spring Boot backend is running.');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <Container maxWidth="md" sx={{ py: 4 }}>
      <Typography variant="h3" component="h1" gutterBottom align="center">
        Email Reply Generator
      </Typography>

      <Box sx={{ mt: 3 }}>
        {/* Input for original email content */}
        <TextField
          fullWidth
          multiline
          rows={6}
          variant="outlined"
          label="Original Email Content"
          value={emailContent || ""}
          onChange={(e) => setEmailContent(e.target.value)}
          sx={{ mb: 2 }}
        />

        {/* Dropdown for selecting the tone */}
        <FormControl fullWidth sx={{ mb: 2 }}>
          <InputLabel id="tone-label">Tone (Optional)</InputLabel>
          <Select
            labelId="tone-label"
            value={tone || ""}
            label="Tone (Optional)"
            onChange={(e) => setTone(e.target.value)}
          >
            <MenuItem value="">None</MenuItem>
            <MenuItem value="professional">Professional</MenuItem>
            <MenuItem value="casual">Casual</MenuItem>
            <MenuItem value="friendly">Friendly</MenuItem>
          </Select>
        </FormControl>

        {/* Generate Button */}
        <Button
          variant="contained"
          onClick={handleSubmit}
          disabled={!emailContent || loading}
          fullWidth
        >
          {loading ? <CircularProgress size={24} color="inherit" /> : "Generate Reply"}
        </Button>
      </Box>

      {/* Error Message Display */}
      {error && (
        <Typography color="error" sx={{ mt: 2 }}>
          {error}
        </Typography>
      )}

      {/* Generated Reply Display */}
      {generatedReply && (
        <Box className="generated-reply-box" sx={{ mt: 4 }}>
          <Typography variant="h6" gutterBottom>
            Generated Reply:
          </Typography>
          <TextField
            fullWidth
            multiline
            rows={6}
            variant="outlined"
            value={generatedReply || ""}
            inputProps={{ readOnly: true }}
          />
          <Button
            variant="outlined"
            sx={{ mt: 2 }}
            onClick={() => navigator.clipboard.writeText(generatedReply)}
          >
            Copy to Clipboard
          </Button>
        </Box>
      )}
    </Container>
  );
}

export default App;

// import { useState, useEffect } from 'react';
// import './App.css';
// import { Box, Button, Container, FormControl, InputLabel, MenuItem, Select, TextField, Typography, Fade } from '@mui/material';
// import CheckCircleIcon from '@mui/icons-material/CheckCircle'; // Make sure to install @mui/icons-material
// import axios from 'axios';

// function App() {
//   const [emailContent, setEmailContent] = useState('');
//   const [tone, setTone] = useState('');
//   const [generatedReply, setGeneratedReply] = useState('');
//   const [loading, setLoading] = useState(false);
//   const [timer, setTimer] = useState(12);
//   const [copied, setCopied] = useState(false);

//   // Timer Logic
//   useEffect(() => {
//     let interval;
//     if (loading && timer > 0) {
//       interval = setInterval(() => {
//         setTimer((prev) => prev - 1);
//       }, 1000);
//     } else if (timer === 0) {
//       clearInterval(interval);
//     }
//     return () => clearInterval(interval);
//   }, [loading, timer]);

//   const handleSubmit = async () => {
//     setLoading(true);
//     setTimer(12); // Reset timer to 12s
//     setGeneratedReply('');
    
//     try {
//       const response = await axios.post('http://localhost:8080/api/email/generate', { emailContent, tone });
//       setGeneratedReply(typeof response.data === 'string' ? response.data : response.data.reply);
//     } catch (err) {
//       console.error("Error:", err);
//     } finally {
//       setLoading(false);
//     }
//   };

//   const handleCopy = () => {
//     navigator.clipboard.writeText(generatedReply);
//     setCopied(true);
//     setTimeout(() => setCopied(false), 2000); // Reset "Copied" sign after 2s
//   };

//   return (
//     <Container maxWidth="md" sx={{ py: 4 }}>
//       <Typography variant="h3" component="h1" gutterBottom align="center">
//         Email AI Assistant
//       </Typography>

//       <Box sx={{ mt: 3 }}>
//         <TextField
//           fullWidth multiline rows={6} variant="outlined" label="Paste Email Content"
//           value={emailContent} onChange={(e) => setEmailContent(e.target.value)}
//           sx={{ mb: 2 }}
//         />

//         <FormControl fullWidth sx={{ mb: 2 }}>
//           <InputLabel id="tone-label">Select Tone</InputLabel>
//           <Select labelId="tone-label" value={tone} label="Select Tone" onChange={(e) => setTone(e.target.value)}>
//             <MenuItem value="">Normal</MenuItem>
//             <MenuItem value="professional">Professional</MenuItem>
//             <MenuItem value="casual">Casual</MenuItem>
//             <MenuItem value="friendly">Friendly</MenuItem>
//           </Select>
//         </FormControl>

//         <Button
//           className="futuristic-button"
//           variant="contained"
//           onClick={handleSubmit}
//           disabled={!emailContent || loading}
//           fullWidth
//         >
//           {loading ? `AI ANALYZING... ${timer}s` : "GENERATE MAGIC"}
//         </Button>
//       </Box>

//       {generatedReply && (
//         <Box className="generated-reply-box" sx={{ mt: 4 }}>
//           <Typography variant="h6" gutterBottom sx={{ color: 'var(--primary-neon)' }}>
//             AI Response Generated:
//           </Typography>
//           <TextField
//             fullWidth multiline rows={6} variant="outlined"
//             value={generatedReply} inputProps={{ readOnly: true }}
//           />
          
//           <Box sx={{ display: 'flex', alignItems: 'center', mt: 2 }}>
//             <Button variant="outlined" onClick={handleCopy} sx={{ mr: 2 }}>
//               {copied ? "TEXT COPIED!" : "COPY TO CLIPBOARD"}
//             </Button>
            
//             <Fade in={copied}>
//               <Box sx={{ display: 'flex', alignItems: 'center', color: '#00ff88' }}>
//                 <CheckCircleIcon sx={{ mr: 1 }} />
//                 <Typography variant="body2" sx={{ fontWeight: 'bold', letterSpacing: '1px' }}>
//                   SUCCESSFULLY COPIED
//                 </Typography>
//               </Box>
//             </Fade>
//           </Box>
//         </Box>
//       )}
//     </Container>
//   );
// }

// export default App;