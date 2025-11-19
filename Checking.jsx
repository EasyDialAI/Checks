import React, { useState, useEffect, useRef } from 'react';
import { 
  Shield, 
  Phone, 
  BarChart3, 
  Lock, 
  Cpu, 
  Globe, 
  CheckCircle, 
  ArrowRight, 
  Menu, 
  X,
  Play,
  Pause,
  Activity,
  CreditCard,
  Users,
  Server
} from 'lucide-react';

/**
 * EasyDial.ai - AI Agentic Calling Platform for BFSI
 * Built with React + Tailwind CSS
 * * Features:
 * - Interactive "Live Call" Simulation
 * - Responsive Navigation
 * - BFSI Specific Feature Set
 * - Trust & Compliance Focus
 */

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav className={`fixed w-full z-50 transition-all duration-300 ${scrolled ? 'bg-white/90 backdrop-blur-md shadow-md py-3' : 'bg-transparent py-5'}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex justify-between items-center">
        <div className="flex items-center space-x-2">
          <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center">
            <Activity className="text-white w-5 h-5" />
          </div>
          <span className={`text-xl font-bold tracking-tight ${scrolled ? 'text-slate-900' : 'text-slate-900'}`}>
            EasyDial<span className="text-blue-600">.ai</span>
          </span>
        </div>

        <div className="hidden md:flex items-center space-x-8">
          <a href="#features" className="text-slate-600 hover:text-blue-600 font-medium transition-colors">Solutions</a>
          <a href="#security" className="text-slate-600 hover:text-blue-600 font-medium transition-colors">Security</a>
          <a href="#compliance" className="text-slate-600 hover:text-blue-600 font-medium transition-colors">Compliance</a>
          <a href="#pricing" className="text-slate-600 hover:text-blue-600 font-medium transition-colors">Enterprise</a>
          <button className="bg-blue-600 text-white px-5 py-2 rounded-full font-semibold hover:bg-blue-700 transition-all shadow-lg shadow-blue-600/20 transform hover:-translate-y-0.5">
            Book Demo
          </button>
        </div>

        <div className="md:hidden">
          <button onClick={() => setIsOpen(!isOpen)} className="text-slate-600">
            {isOpen ? <X /> : <Menu />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden bg-white border-b border-slate-100 absolute w-full">
          <div className="px-4 pt-2 pb-6 space-y-2">
            <a href="#features" className="block py-2 text-slate-600 font-medium">Solutions</a>
            <a href="#security" className="block py-2 text-slate-600 font-medium">Security</a>
            <a href="#compliance" className="block py-2 text-slate-600 font-medium">Compliance</a>
            <button className="w-full mt-4 bg-blue-600 text-white px-5 py-3 rounded-lg font-semibold">
              Book Demo
            </button>
          </div>
        </div>
      )}
    </nav>
  );
};

const CallSimulator = () => {
  const [step, setStep] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);

  const conversation = [
    { role: 'agent', text: "Hello Sarah, this is EasyDial's fraud prevention agent calling regarding a recent transaction." },
    { role: 'user', text: "Oh? Which transaction is it?" },
    { role: 'agent', text: "We detected a charge of $4,500 at 'Luxury Imports' in Paris, France, 5 minutes ago. Did you authorize this?" },
    { role: 'user', text: "No! I'm in New York right now. I definitely didn't buy that." },
    { role: 'agent', text: "Understood. I've blocked the card ending in 4291 immediately. Would you like me to issue a replacement card to your home address?" },
    { role: 'user', text: "Yes, please. That would be great." },
    { role: 'agent', text: "Done. It will arrive in 2 business days. Is there anything else I can help you with?" },
    { role: 'system', text: "Call Intent: FRAUD_CONFIRMED | Sentiment: ANXIOUS -> RELIEVED | Action: BLOCK_CARD, ISSUE_NEW" }
  ];

  useEffect(() => {
    let timer;
    if (isPlaying && step < conversation.length) {
      timer = setTimeout(() => {
        setStep(s => s + 1);
      }, 2500); // Delay between messages
    } else if (step >= conversation.length) {
      setIsPlaying(false);
    }
    return () => clearTimeout(timer);
  }, [isPlaying, step]);

  const resetDemo = () => {
    setStep(0);
    setIsPlaying(true);
  };

  return (
    <div className="bg-white rounded-2xl shadow-2xl border border-slate-200 overflow-hidden max-w-md w-full mx-auto transform transition-all hover:scale-[1.02]">
      <div className="bg-slate-900 p-4 flex justify-between items-center">
        <div className="flex items-center space-x-2">
          <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
          <span className="text-slate-200 text-sm font-medium">Live Agent Simulation</span>
        </div>
        <div className="flex space-x-2">
          <button 
            onClick={isPlaying ? () => setIsPlaying(false) : resetDemo}
            className="text-white hover:text-blue-400 transition-colors"
          >
            {isPlaying ? <Pause size={18} /> : <Play size={18} />}
          </button>
        </div>
      </div>
      
      <div className="h-80 overflow-y-auto p-4 space-y-4 bg-slate-50">
        {conversation.slice(0, step + 1).map((msg, idx) => (
          <div 
            key={idx} 
            className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'} animate-fade-in-up`}
          >
            {msg.role === 'system' ? (
              <div className="w-full bg-blue-50 border border-blue-100 rounded-lg p-2 text-xs text-blue-800 font-mono mt-2">
                {msg.text}
              </div>
            ) : (
              <div className={`max-w-[80%] p-3 rounded-xl text-sm shadow-sm ${
                msg.role === 'agent' 
                  ? 'bg-white text-slate-700 border border-slate-200 rounded-tl-none' 
                  : 'bg-blue-600 text-white rounded-tr-none'
              }`}>
                <p className="font-semibold text-xs opacity-70 mb-1 uppercase">{msg.role === 'agent' ? 'AI Agent' : 'Customer'}</p>
                {msg.text}
              </div>
            )}
          </div>
        ))}
        {step === 0 && !isPlaying && (
          <div className="h-full flex flex-col items-center justify-center text-slate-400 space-y-2">
            <Activity size={32} />
            <span className="text-sm">Click Play to simulate a fraud alert call</span>
          </div>
        )}
      </div>

      <div className="p-4 bg-white border-t border-slate-100 flex justify-between items-center">
        <div className="flex flex-col">
          <span className="text-xs text-slate-500 uppercase font-bold">Latency</span>
          <span className="text-sm font-mono text-green-600">~400ms</span>
        </div>
        <div className="flex flex-col text-right">
          <span className="text-xs text-slate-500 uppercase font-bold">Compliance</span>
          <span className="text-sm font-mono text-blue-600">PCI-DSS Active</span>
        </div>
      </div>
    </div>
  );
};

const Hero = () => {
  return (
    <section className="relative pt-32 pb-20 lg:pt-48 lg:pb-32 overflow-hidden">
      {/* Background Elements */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden -z-10">
        <div className="absolute -top-24 -right-24 w-96 h-96 bg-blue-100 rounded-full blur-3xl opacity-50"></div>
        <div className="absolute top-1/2 -left-24 w-72 h-72 bg-indigo-100 rounded-full blur-3xl opacity-50"></div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          
          {/* Text Content */}
          <div className="space-y-8">
            <div className="inline-flex items-center space-x-2 bg-blue-50 border border-blue-100 rounded-full px-3 py-1">
              <span className="flex h-2 w-2 rounded-full bg-blue-600"></span>
              <span className="text-sm text-blue-800 font-medium">Designed for BFSI Sector</span>
            </div>
            
            <h1 className="text-5xl lg:text-6xl font-extrabold text-slate-900 leading-tight">
              The Intelligent Voice of <span className="text-blue-600">Finance</span>
            </h1>
            
            <p className="text-xl text-slate-600 leading-relaxed max-w-lg">
              Automate millions of secure, compliant conversations. From loan collections to fraud alerts, EasyDial deploys agentic AI that understands context, emotion, and banking regulations.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4">
              <button className="px-8 py-4 bg-blue-600 text-white rounded-xl font-bold text-lg hover:bg-blue-700 transition-all shadow-xl shadow-blue-600/20 flex items-center justify-center">
                Deploy Your Agent <ArrowRight className="ml-2 w-5 h-5" />
              </button>
              <button className="px-8 py-4 bg-white text-slate-700 border border-slate-200 rounded-xl font-bold text-lg hover:bg-slate-50 transition-all flex items-center justify-center">
                View Compliance Docs
              </button>
            </div>

            <div className="flex items-center gap-6 text-sm text-slate-500 pt-4">
              <div className="flex items-center gap-2">
                <Shield className="w-4 h-4 text-green-600" /> SOC2 Type II
              </div>
              <div className="flex items-center gap-2">
                <Lock className="w-4 h-4 text-green-600" /> ISO 27001
              </div>
              <div className="flex items-center gap-2">
                <Server className="w-4 h-4 text-green-600" /> On-Premise Options
              </div>
            </div>
          </div>

          {/* Interactive Demo Side */}
          <div className="relative">
            <div className="absolute -inset-4 bg-gradient-to-r from-blue-600 to-indigo-600 rounded-3xl opacity-20 blur-lg transform rotate-2"></div>
            <CallSimulator />
            
            {/* Floating Stats Cards */}
            <div className="absolute -bottom-6 -right-6 bg-white p-4 rounded-xl shadow-lg border border-slate-100 hidden md:block animate-float">
              <div className="flex items-center gap-3">
                <div className="p-2 bg-green-100 rounded-lg">
                  <BarChart3 className="w-6 h-6 text-green-600" />
                </div>
                <div>
                  <p className="text-xs text-slate-500 font-bold uppercase">Collection Rate</p>
                  <p className="text-lg font-bold text-slate-900">+34% vs Manual</p>
                </div>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

const FeatureCard = ({ icon: Icon, title, description, active = false }) => (
  <div className={`p-8 rounded-2xl border transition-all duration-300 ${active ? 'bg-blue-600 border-blue-600 shadow-xl shadow-blue-900/20' : 'bg-white border-slate-100 hover:border-blue-200 hover:shadow-lg'}`}>
    <div className={`w-12 h-12 rounded-xl flex items-center justify-center mb-6 ${active ? 'bg-white/20' : 'bg-blue-50'}`}>
      <Icon className={`w-6 h-6 ${active ? 'text-white' : 'text-blue-600'}`} />
    </div>
    <h3 className={`text-xl font-bold mb-3 ${active ? 'text-white' : 'text-slate-900'}`}>{title}</h3>
    <p className={`leading-relaxed ${active ? 'text-blue-100' : 'text-slate-600'}`}>{description}</p>
  </div>
);

const Features = () => {
  return (
    <section id="features" className="py-24 bg-slate-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-blue-600 font-semibold tracking-wide uppercase text-sm mb-3">Why EasyDial?</h2>
          <h3 className="text-3xl md:text-4xl font-extrabold text-slate-900 mb-4">Engineered for the complexities of Banking</h3>
          <p className="text-slate-600 text-lg">Generic AI agents fail in finance. Our platform is built from the ground up to handle strict regulations, complex data, and high-stakes conversations.</p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          <FeatureCard 
            icon={Shield}
            title="Compliance Guardrails"
            description="Built-in PII redaction, script adherence monitoring, and real-time compliance checks ensure every call meets regulatory standards (TCPA, GDPR)."
            active={true}
          />
          <FeatureCard 
            icon={Cpu}
            title="Context-Aware Neural Voice"
            description="Our agents remember past interactions, access CRM data in real-time, and switch languages instantly to provide a truly personalized banking experience."
          />
          <FeatureCard 
            icon={Server}
            title="Hybrid Cloud Deployment"
            description="Deploy in our secure cloud or within your own VPC. Complete data sovereignty for financial institutions that cannot let data leave their perimeter."
          />
          <FeatureCard 
            icon={BarChart3}
            title="Sentiment Analytics"
            description="Detect frustrated customers instantly and seamlessly hand off to human supervisors with full context summary."
          />
          <FeatureCard 
            icon={CreditCard}
            title="Secure Payments"
            description="PCI-DSS compliant IVR flows allow agents to securely collect payments or verify identities without exposing sensitive data."
          />
          <FeatureCard 
            icon={Users}
            title="Massive Scalability"
            description="Scale from 10 to 10,000 concurrent calls instantly during high-volume events like fraud spikes or marketing campaigns."
          />
        </div>
      </div>
    </section>
  );
};

const UseCaseSection = () => {
  const useCases = [
    { title: "Loan Collections", desc: "Empathetic, persistent negotiation that improves recovery rates.", stat: "30% Increase" },
    { title: "Fraud Verification", desc: "Instant outbound calls to verify suspicious transactions.", stat: "< 1min Response" },
    { title: "Insurance Claims", desc: "First notice of loss (FNOL) automation and status updates.", stat: "24/7 Available" },
    { title: "KYC & Onboarding", desc: "Automated document collection and identity verification.", stat: "40% Faster" }
  ];

  return (
    <section className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <div>
            <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-6">
              Versatile agents for every financial workflow.
            </h2>
            <p className="text-slate-600 text-lg mb-8">
              EasyDial isn't just a chatbot with a voice. It's a sophisticated decision-making engine capable of handling complex, multi-turn financial workflows.
            </p>
            
            <div className="space-y-4">
              {useCases.map((item, idx) => (
                <div key={idx} className="flex items-start p-4 rounded-xl hover:bg-slate-50 transition-colors border border-transparent hover:border-slate-100 group">
                  <div className="h-10 w-10 rounded-full bg-blue-100 flex items-center justify-center mr-4 shrink-0 group-hover:bg-blue-600 transition-colors">
                    <CheckCircle className="w-5 h-5 text-blue-600 group-hover:text-white" />
                  </div>
                  <div>
                    <h4 className="text-lg font-bold text-slate-900">{item.title}</h4>
                    <p className="text-slate-500 text-sm mb-1">{item.desc}</p>
                    <span className="inline-block px-2 py-1 bg-green-100 text-green-700 text-xs font-bold rounded uppercase">{item.stat}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="relative h-[500px] bg-slate-900 rounded-3xl overflow-hidden shadow-2xl flex flex-col">
            <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-blue-500 to-purple-500"></div>
            <div className="p-6 border-b border-slate-800 flex justify-between items-center">
              <span className="text-slate-400 font-mono text-sm">Workflow Editor</span>
              <div className="flex gap-2">
                <div className="w-3 h-3 rounded-full bg-red-500"></div>
                <div className="w-3 h-3 rounded-full bg-yellow-500"></div>
                <div className="w-3 h-3 rounded-full bg-green-500"></div>
              </div>
            </div>
            
            <div className="flex-1 p-6 relative">
              {/* Abstract Visualization of a Workflow Node Graph */}
              <div className="absolute top-12 left-12 bg-blue-600 p-4 rounded-xl w-48 shadow-lg border border-blue-400 z-10">
                <div className="text-xs text-blue-200 mb-1">Trigger</div>
                <div className="font-bold text-white">High-Risk Transaction</div>
              </div>
              
              <svg className="absolute top-0 left-0 w-full h-full pointer-events-none">
                <path d="M180 80 C 180 150, 180 150, 300 200" stroke="#475569" strokeWidth="2" fill="none" strokeDasharray="5,5" />
                <path d="M180 80 C 180 150, 180 150, 100 200" stroke="#475569" strokeWidth="2" fill="none" strokeDasharray="5,5" />
              </svg>

              <div className="absolute top-48 left-8 bg-slate-800 p-4 rounded-xl w-40 shadow-lg border border-slate-700">
                <div className="text-xs text-slate-400 mb-1">Action</div>
                <div className="font-bold text-white">Call Customer</div>
              </div>

              <div className="absolute top-48 left-64 bg-slate-800 p-4 rounded-xl w-40 shadow-lg border border-slate-700">
                <div className="text-xs text-slate-400 mb-1">Action</div>
                <div className="font-bold text-white">SMS Alert</div>
              </div>

               <div className="absolute bottom-12 left-24 bg-green-900/50 p-4 rounded-xl w-56 shadow-lg border border-green-800 backdrop-blur-sm">
                <div className="text-xs text-green-400 mb-1">Outcome</div>
                <div className="font-bold text-white">Card Blocked & Reissued</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

const Footer = () => {
  return (
    <footer className="bg-slate-900 text-slate-300 py-12 border-t border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-4 gap-8 mb-8">
          <div className="col-span-1 md:col-span-1">
            <div className="flex items-center space-x-2 mb-4">
              <Activity className="text-blue-500 w-6 h-6" />
              <span className="text-xl font-bold text-white">
                EasyDial<span className="text-blue-500">.ai</span>
              </span>
            </div>
            <p className="text-sm text-slate-400">
              Pioneering agentic AI for the banking and insurance sectors. Secure, compliant, and human-like.
            </p>
          </div>
          
          <div>
            <h4 className="text-white font-bold mb-4">Platform</h4>
            <ul className="space-y-2 text-sm">
              <li><a href="#" className="hover:text-blue-400 transition-colors">Voice Agents</a></li>
              <li><a href="#" className="hover:text-blue-400 transition-colors">Knowledge Graph</a></li>
              <li><a href="#" className="hover:text-blue-400 transition-colors">Compliance Engine</a></li>
              <li><a href="#" className="hover:text-blue-400 transition-colors">Integrations</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-bold mb-4">Company</h4>
            <ul className="space-y-2 text-sm">
              <li><a href="#" className="hover:text-blue-400 transition-colors">About Us</a></li>
              <li><a href="#" className="hover:text-blue-400 transition-colors">Careers</a></li>
              <li><a href="#" className="hover:text-blue-400 transition-colors">Security Portal</a></li>
              <li><a href="#" className="hover:text-blue-400 transition-colors">Contact</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-bold mb-4">Subscribe</h4>
            <div className="flex flex-col space-y-2">
              <input type="email" placeholder="Enter your work email" className="bg-slate-800 border border-slate-700 rounded px-3 py-2 text-sm focus:outline-none focus:border-blue-500" />
              <button className="bg-blue-600 text-white py-2 rounded text-sm font-bold hover:bg-blue-700 transition-colors">
                Get Updates
              </button>
            </div>
          </div>
        </div>
        
        <div className="pt-8 border-t border-slate-800 flex flex-col md:flex-row justify-between items-center text-xs text-slate-500">
          <p>&copy; 2025 EasyDial.ai. All rights reserved.</p>
          <div className="flex space-x-6 mt-4 md:mt-0">
            <a href="#" className="hover:text-white">Privacy Policy</a>
            <a href="#" className="hover:text-white">Terms of Service</a>
            <a href="#" className="hover:text-white">Cookie Settings</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

const App = () => {
  return (
    <div className="font-sans text-slate-900 bg-white antialiased">
      <Navbar />
      <Hero />
      <Features />
      <UseCaseSection />
      <div className="py-20 bg-blue-600">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold text-white mb-6">Ready to transform your customer operations?</h2>
          <p className="text-blue-100 text-lg mb-8">Join the leading financial institutions using EasyDial to automate millions of calls securely.</p>
          <div className="flex flex-col sm:flex-row justify-center gap-4">
            <button className="bg-white text-blue-600 px-8 py-4 rounded-xl font-bold text-lg hover:bg-slate-100 transition-all shadow-lg">
              Schedule a Consultation
            </button>
            <button className="bg-blue-700 text-white border border-blue-500 px-8 py-4 rounded-xl font-bold text-lg hover:bg-blue-800 transition-all">
              Listen to Samples
            </button>
          </div>
        </div>
      </div>
      <Footer />
    </div>
  );
};

export default App;