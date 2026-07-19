const { google } = require('googleapis');
express = require('express');
axios = require('axios');
bodyParser = require('body-parser');
fetch = require("isomorphic-fetch");
rateLimit = require('express-rate-limit');


const app = express();
const path = require('path');


app.use(express.static(path.join(__dirname, 'crossFile')));
app.use(bodyParser.urlencoded({ extended: true }));
app.use(express.json());

const partials = require('express-partials')
app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'pageDirectories'));
app.use(express.static(path.join(__dirname, 'subDirectories')));
app.use(partials())
app.use('/crossFile', express.static(path.join(__dirname, 'crossFile')));

// Define page metadata for each route
const pageMetadata = {
  home: {
    title: 'Sivad Cleaning Services - Professional Cleaning in Edmonton, AB',
    description: 'We offer professional cleaning to homeowners in the Edmonton, AB area.',
    pageName: 'Home'
  },
  about: {
    title: 'About Sivad Cleaning Services - Edmonton Cleaning Company',
    description: 'Learn about our professional cleaning company serving Edmonton, AB.',
    pageName: 'About Us'
  },
  testimonials: {
    title: 'Client Testimonials - Sivad Cleaning Services Edmonton',
    description: 'Read what our clients say about our cleaning services in Edmonton.',
    pageName: 'Testimonials'
  },
  contact: {
    title: 'Contact Sivad Cleaning Services - Edmonton, AB',
    description: 'Get in touch with our cleaning team in Edmonton. Request a quote today.',
    pageName: 'Contact Us'
  },
  gallery: {
    title: 'Photo Gallery - Sivad Cleaning Services Edmonton',
    description: 'View our gallery of before and after cleaning projects in Edmonton.',
    pageName: 'Gallery'
  },
  services: {
    title: 'Our Cleaning Services - Sivad Cleaning Edmonton',
    description: 'Explore our residential and commercial cleaning services in Edmonton.',
    pageName: 'Services'
  },
  socials: {
    title: 'Follow Sivad Cleaning Services on Social Media',
    description: 'Connect with us on social media platforms.',
    pageName: 'Social Media'
  },
  beforeafter: {
    title: 'Before & After Gallery - Sivad Cleaning Services Edmonton',
    description: 'See the amazing transformations from our professional cleaning services in Edmonton.',
    pageName: 'Before & After'
  }
};

// Update route handlers to include metadata
app.get('/', (req, res) => {
  const metadata = pageMetadata.home;
  res.render('1 - home', {
    currentPage: 'home',
    pageName: metadata.pageName,
    title: metadata.title,
    description: metadata.description
  });
});

app.get('/about', (req, res) => {
  const metadata = pageMetadata.about;
  res.render('2 - about', {
    currentPage: 'about',
    pageName: metadata.pageName,
    title: metadata.title,
    description: metadata.description
  });
});

app.get('/testimonials', (req, res) => {
  const metadata = pageMetadata.testimonials;
  res.render('3 - testimonials', {
    currentPage: 'testimonials',
    pageName: metadata.pageName,
    title: metadata.title,
    description: metadata.description
  });
});

app.get('/contact', (req, res) => {
  const metadata = pageMetadata.contact;
  res.render('4 - contact', {
    currentPage: 'contact',
    pageName: metadata.pageName,
    title: metadata.title,
    description: metadata.description
  });
});

app.get('/gallery', (req, res) => {
  const metadata = pageMetadata.gallery;
  res.render('5 - gallery', {
    currentPage: 'gallery',
    pageName: metadata.pageName,
    title: metadata.title,
    description: metadata.description
  });
});

app.get('/services', (req, res) => {
  const metadata = pageMetadata.services;
  res.render('6 - services', {
    currentPage: 'services',
    pageName: metadata.pageName,
    title: metadata.title,
    description: metadata.description
  });
});

app.get('/socials', (req, res) => {
  const metadata = pageMetadata.socials;
  res.render('0 - socials', {
    currentPage: 'socials',
    pageName: metadata.pageName,
    title: metadata.title,
    description: metadata.description
  });
});

app.get('/beforeafter', (req, res) => {
  const metadata = pageMetadata.beforeafter;
  res.render('7 - beforeafter', {
    currentPage: 'beforeafter',
    pageName: metadata.pageName,
    title: metadata.title,
    description: metadata.description
  });
});



////////////////////
// Google captcha
////////////////////
app.post('/submit-form', async (req, res) => {
  const token = req.body['g-recaptcha-response'];
  const formData = req.body.formData;

  const verificationURL = `https://www.google.com/recaptcha/api/siteverify?secret=${process.env['recaptcha']}&response=${token}`;

  try {
    const response = await fetch(verificationURL, { method: "POST" });
    const data = await response.json();

    if (!data.success) {
      res.json({ status: 'fail', message: 'Info failed to send.' });
      return;
    }

    if (data.success) {
      await updateSheet(formData.name, formData.phone, formData.email, formData.message);
      res.json({ status: 'success', message: 'Info sent successfully.' });
    }
    
  } catch (error) {
    console.error('Fetch error:', error);
  }
  
});



/////////////
// send mails
/////////////

// Profanity filter
async function filterProfanity(text) {
    const response = await fetch(`https://www.purgomalum.com/service/json?text=${encodeURIComponent(text)}`);
    const result = await response.json();
    return result.result;
}

const nodemailer = require('nodemailer');

// Nodemailer configuration
const transporter = nodemailer.createTransport({
  service: "gmail",
  auth: {
    user: "exceeltrcode@gmail.com",
    pass: process.env["emailPassword"],
  },
});


app.post('/send-email', async (req, res) => {
  let email = req.body.email;

  email = await filterProfanity(email);

  const mailOptions = {
    from: 'exceeltrcode@gmail.com',
    to: 'info@sivadcleaningservices.ca',
    subject: 'Sivad Cleaning Services - Mailing List Request',
    html: `<p><strong>User's email:</strong> ${email}</p>
           <p>This user has requested to be added to your mailing list!</p>
           <p><em>This is an automated message from your website (sivadcleaningservices.ca), do not reply to this email.</em></p>`,
  };

  transporter.sendMail(mailOptions, (error, info) => {
    if (error) {
      console.error('Error sending email:', error);
      res.status(500).json({ message: 'Error sending email' });
    } else {
      console.log('Email sent:', info.response);
      res.status(200).json({ message: 'Email sent successfully' });
    }
  });
});


////////////////////
// Google sheets page
////////////////////

const googleSheetPage = 'Responses';

// authenticate the service account
const googleAuth = new google.auth.JWT(
    process.env['clientEmail'],
    null,
  (process.env['privateKeyGoogleSheets'] || '').replace(/\\n/g, '\n'),
    'https://www.googleapis.com/auth/spreadsheets'
);

function sanitizeSheetsInput(input) {
  return input.replace(/=/g, "'=")
              .replace(/\+/g, "'+")
              .replace(/-/g, "'-");
}

async function updateSheet(name, phone, email, message) {
  email = await filterProfanity(email);
  name = await filterProfanity(name);
  message = await filterProfanity(message);
  
  try {
    const sheets = google.sheets({ version: 'v4', auth: googleAuth });
    // Determine the range to update
    const range = `${googleSheetPage}!A:B`;
    let data = await sheets.spreadsheets.values.get({
      auth: googleAuth,
      spreadsheetId: (process.env['googleSheetID'] || '').replace(/\\n/g, '\n'),
      range: range,
    });
    // Append data below last non-empty row in the specified range
    const existingRowCount = data.data.values?.length || 0;
    let updatedRange = `${googleSheetPage}!A${existingRowCount + 1}`;
    await sheets.spreadsheets.values.append({
        auth: googleAuth,
        spreadsheetId: (process.env['googleSheetID'] || '').replace(/\\n/g, '\n'),
        range: updatedRange,
        valueInputOption: 'USER_ENTERED',
        resource: {
          values: [[sanitizeSheetsInput(name), sanitizeSheetsInput(phone), sanitizeSheetsInput(email), sanitizeSheetsInput(message)]],
        }
    });

    // Send the verification email
    const mailOptions = {
      from: "exceeltrcode@gmail.com",
      to: "info@sivadcleaningservices.ca",
      subject: "Sivad Cleaning Services - User Contact",
      html: `<p><strong>From:</strong> ${name}</p>
             <p><strong>User's email:</strong> ${email}</p>
             <p><strong>User's phone:</strong> ${phone}</p>
             <p><strong>User's message:</strong> ${message}</p>
             <p><em>This is an automated message from your website (sivadcleaningservices.ca), do not reply to this email.</em></p>`,
    };


    transporter.sendMail(mailOptions, (error, info) => {
      if (error) {
        console.error("Error sending email:", error);
        res.status(500).send("Error sending email");
      } else {
        res.status(200).send("Email sent successfully");
      }
    });
  }
  catch(err) {
    console.log("contactForm error", err);  
  }
}


////////////////////
// Google Reviews Fetcher
////////////////////

app.get('/api/google-reviews', async (req, res) => {
  try {
    const placeId = 'ChIJMyg7e69UIWYRcVJQhlhu7yI';
    const apiKey = process.env.GOOGLE_PLACES_API_KEY;

    if (!apiKey) {
      return res.status(500).json({ error: 'Google Places API key not configured' });
    }

    const url = `https://places.googleapis.com/v1/places/${placeId}`;
    const headers = {
      'Content-Type': 'application/json',
      'X-Goog-Api-Key': apiKey,
      'X-Goog-FieldMask': 'id,displayName,rating,userRatingCount,reviews'
    };

    const { data } = await axios.get(url, { headers });

    const rawReviews = data.reviews || [];

    // Map new API -> old fields your frontend uses
    const mapped = rawReviews.map(r => {
      const text =
        r.text?.text ||
        r.originalText?.text ||
        '';

      const author =
        r.authorAttribution?.displayName ||
        'Google user';

      const unixSeconds = r.publishTime
        ? Math.floor(new Date(r.publishTime).getTime() / 1000)
        : null;

      return {
        rating: r.rating,
        text,
        author_name: author,
        time: unixSeconds
      };
    });

    const fiveStarReviews = mapped
      .filter(r => r.rating === 5)
      .sort((a, b) => (b.time || 0) - (a.time || 0))
      .slice(0, 5);

    res.json({
      reviews: fiveStarReviews,
      totalRating: data.rating,
      totalReviews: data.userRatingCount
    });
  } catch (error) {
    console.error('Error fetching Google reviews:', error.response?.data || error.message);
    res.status(500).json({
      error: 'Failed to fetch reviews',
      details: error.message
    });
  }
});



////////////////////
// ChatBot bro
////////////////////

// Rate limiter middleware
// const limiter = rateLimit({
//   windowMs: 15 * 60 * 1000, // 15 minutes
//   max: 200, // Limit each IP to 200 requests per `window` (here, per 15 minutes)
//   message: 'Too many requests from this IP, please try again after 15 minutes', // Custom message
//   headers: true, // Send rate limit info in headers
// });

app.post('/webhook', async (req, res) => {
    const userMessage = req.body.message;

    // Sanitize the user input
    const sanitizedMessage = userMessage.replace(/[\W_]+/g, " ");
    try {
        // Send the message to the chat bot
        const response = await axios.post(process.env['chatbotLink'], {
          sender: 'user',
          message: sanitizedMessage
        }, {
          headers: {
            'X-API-KEY': process.env['chatbotKey']
          }
        });

        const botResponse = response.data[0]?.text || 'No response from bot';
        const buttons = response.data[0]?.buttons || [];

        res.json({ response: botResponse, buttons: buttons });
    } catch (error) {
        console.error('Error communicating with chat bot:', {
            message: error.message,
        });
        res.status(500).json({ error: 'Failed to communicate with chat bot' });
    }
});


// Start the server
app.listen(3000, () => {
});

