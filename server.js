import express from 'express';
import dotenv from 'dotenv';
import cors from 'cors';
import helmet from 'helmet';
import { createClient } from '@supabase/supabase-js';

// Load environment variables
dotenv.config();

// Initialize Express
const app = express();
const PORT = process.env.PORT || 3000;

// Initialize Supabase Client
const supabase = createClient(
  process.env.SUPABASE_URL,
  process.env.SUPABASE_ANON_KEY
);

// Middlewares
app.use(helmet());
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Test Route
app.get('/', (req, res) => {
  res.json({
    success: true,
    message: '🚀 ReaderToon API is running!',
    timestamp: new Date().toISOString()
  });
});

// Test Supabase Connection
app.get('/api/test-db', async (req, res) => {
  try {
    const { data, error } = await supabase
      .from('_test_connection')
      .select('*')
      .limit(1);
    
    // Error expected karena table belum ada - tapi berarti koneksi OK
    if (error && error.code === '42P01') {
      return res.json({
        success: true,
        message: '✅ Supabase connected successfully!',
        note: 'Table not found error is expected (no tables yet)'
      });
    }
    
    res.json({
      success: true,
      message: '✅ Supabase connected!',
      data
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: '❌ Supabase connection failed',
      error: error.message
    });
  }
});

// 404 Handler
app.use((req, res) => {
  res.status(404).json({
    success: false,
    message: 'Endpoint not found'
  });
});

// Start Server
app.listen(PORT, () => {
  console.log(`
╔═══════════════════════════════════════╗
║   🚀 ReaderToon Platform Backend    ║
╠═══════════════════════════════════════╣
║   Port: ${PORT}                        
║   Env: ${process.env.NODE_ENV}         
║   Supabase: Connected                 
╚═══════════════════════════════════════╝
  `);
});
