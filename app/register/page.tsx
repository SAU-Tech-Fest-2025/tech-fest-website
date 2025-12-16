"use client";
import { useState, useRef } from "react";
import emailjs from "@emailjs/browser";

export default function Register() {
  const form = useRef<any>(null);
  const [status, setStatus] = useState("");
  const SERVICE_ID = "service_cjp55ki"; 
  const TEMPLATE_ID = "template_0h1c1ag"; 
  const PUBLIC_KEY = "lIhKaXcL_-wCySjc2";   
  


  const sendEmail = (e: any) => {
    e.preventDefault();
    setStatus("Sending...");

    emailjs
      .sendForm(SERVICE_ID, TEMPLATE_ID, form.current, PUBLIC_KEY)
      .then(
        (result) => {
          console.log(result.text);
          setStatus("Submitted!");
          alert("✅ Proposal Sent Successfully! We will review it and contact you.");
          e.target.reset(); 
          setStatus(""); 
        },
        (error) => {
          console.log(error.text);
          setStatus("Error");
          alert("❌ Failed to send. Please try again or contact us directly.");
        }
      );
  };

  return (
    <div className="min-h-screen bg-gray-900 text-white flex items-center justify-center p-4">
      <div className="bg-black p-8 rounded-2xl shadow-2xl border border-gray-800 w-full max-w-2xl">
        <h1 className="text-3xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-purple-500 mb-2">
          Event Proposal Registration
        </h1>
        <p className="text-gray-400 mb-8">Submit your event idea for SAU Tech Fest.</p>

        <form ref={form} onSubmit={sendEmail} className="space-y-6">
          
          {/* Student Details */}
          <div className="grid md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm text-gray-400 mb-2">Your Name</label>
              <input required name="user_name" className="w-full bg-gray-900 border border-gray-700 rounded p-3 focus:border-blue-500 outline-none" placeholder="John Doe" />
            </div>
            <div>
              <label className="block text-sm text-gray-400 mb-2">Enrollment Number</label>
              <input 
                required 
                name="enrollment_number" 
                className="w-full bg-gray-900 border border-gray-700 rounded p-3 focus:border-blue-500 outline-none" 
                placeholder="SAU/CS/BTEC(CSE)/2024/01" 
              />
            </div>
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm text-gray-400 mb-2">Your Email</label>
              <input required type="email" name="user_email" className="w-full bg-gray-900 border border-gray-700 rounded p-3 focus:border-blue-500 outline-none" placeholder="john@student.sau.int" />
            </div>
            <div>
              <label className="block text-sm text-gray-400 mb-2">Phone Number</label>
              <input 
                required 
                type="tel" 
                name="user_phone" 
                className="w-full bg-gray-900 border border-gray-700 rounded p-3 focus:border-blue-500 outline-none" 
                placeholder="+91 98765 43210" 
              />
            </div>
          </div>

          <div className="border-t border-gray-800 my-4 pt-4">
             <h3 className="text-blue-500 font-bold mb-4">Event Details</h3>
             
             <div className="mb-4">
                <label className="block text-sm text-gray-400 mb-2">Event Title</label>
                <input required name="event_title" className="w-full bg-gray-900 border border-gray-700 rounded p-3 focus:border-blue-500 outline-none" placeholder="e.g. Robo Wars" />
             </div>

             <div className="mb-4">
                <label className="block text-sm text-gray-400 mb-2">Event Description</label>
                <textarea required name="description" rows={3} className="w-full bg-gray-900 border border-gray-700 rounded p-3 focus:border-blue-500 outline-none" placeholder="Explain the event rules and flow..." />
             </div>

             <div className="mb-4">
                <label className="block text-sm text-gray-400 mb-2">Requirements / Resources Needed</label>
                <textarea required name="requirements" rows={2} className="w-full bg-gray-900 border border-gray-700 rounded p-3 focus:border-blue-500 outline-none" placeholder="e.g. 5 Tables, Projector, Sound System..." />
             </div>
          </div>

          {/* Mentor Details */}
          <div className="border-t border-gray-800 my-4 pt-4">
             <h3 className="text-blue-500 font-bold mb-4">Faculty Mentor</h3>
             <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm text-gray-400 mb-2">Mentor Name</label>
                  <input required name="mentor_name" className="w-full bg-gray-900 border border-gray-700 rounded p-3 focus:border-blue-500 outline-none" placeholder="Dr. Smith" />
                </div>
                <div>
                  <label className="block text-sm text-gray-400 mb-2">Mentor Email</label>
                  <input required type="email" name="mentor_email" className="w-full bg-gray-900 border border-gray-700 rounded p-3 focus:border-blue-500 outline-none" placeholder="smith@sau.int" />
                </div>
             </div>
          </div>

          <button type="submit" disabled={status === "Sending..."} className="w-full bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-500 hover:to-purple-500 text-white font-bold py-4 rounded-xl transition-all">
            {status === "Sending..." ? "Sending..." : "Submit Proposal 🚀"}
          </button>
        </form>
      </div>
    </div>
  );
}