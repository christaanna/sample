-- Create the table for storing company knowledge
CREATE TABLE IF NOT EXISTS company_knowledge (
    id SERIAL PRIMARY KEY,
    category VARCHAR(100) NOT NULL,
    keywords TEXT[] NOT NULL,
    response TEXT NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Create the table for storing chat sessions/history
CREATE TABLE IF NOT EXISTS chat_history (
    id SERIAL PRIMARY KEY,
    user_id VARCHAR(100), -- Can be a session ID or specific user ID if auth exists
    sender VARCHAR(10) CHECK (sender IN ('user', 'bot')),
    message TEXT NOT NULL,
    timestamp TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Seed initial data based on the extracted website info
INSERT INTO company_knowledge (category, keywords, response) VALUES
('Company Info', ARRAY['who are you', 'company', 'about', 'vorcas', 'description'], 'Vorcas Tech Lab is a technology-driven company providing modern digital solutions for startups and enterprises. We focus on building scalable, secure, and innovative software products.'),
('Services', ARRAY['service', 'offer', 'do you do'], 'At Vorcas Tech Lab, we offer a wide range of services including: Website Development, Web Applications, Mobile App Development, Cloud Solutions, Automation Solutions, and UI/UX Design.'),
('Website Development', ARRAY['website', 'web dev', 'web design', 'site'], 'We build responsive and high-performance websites tailored to your brand.'),
('Web Applications', ARRAY['web app', 'webapp', 'platform'], 'Scalable and secure web applications built with modern frameworks.'),
('Mobile Apps', ARRAY['mobile', 'app', 'android', 'ios'], 'Native and cross-platform mobile apps for iOS and Android.'),
('Cloud Solutions', ARRAY['cloud', 'aws', 'hosting'], 'Reliable cloud infrastructure and deployment services using AWS.'),
('Automation', ARRAY['automation', 'automate', 'bot'], 'Streamlining business processes with intelligent automation tools.'),
('UI/UX', ARRAY['ui', 'ux', 'design'], 'User-centric design creating intuitive and engaging digital experiences.'),
('Technology', ARRAY['tech', 'stack', 'language', 'framework', 'react', 'node'], 'Our tech stack includes: Frontend (React, HTML, CSS, JS), Backend (Node.js, Python, Java), Cloud (AWS), and Databases (PostgreSQL, MongoDB).'),
('Careers', ARRAY['career', 'job', 'hiring', 'intern', 'work'], 'We are hiring passionate developers and designers for internships and full-time roles. Please send your resume to contact@vorcastechlab.com.'),
('Contact', ARRAY['contact', 'email', 'phone', 'hour', 'reach'], 'You can reach us at contact@vorcastechlab.com. Our working hours are Monday to Friday, 9:30 AM – 6:30 PM.'),
('Policies', ARRAY['refund', 'payment'], 'Regarding refunds: No refunds once work has commenced or deliverables have been shared. Payments follow milestone or phased billing.');
