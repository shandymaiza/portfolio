import { Mail, Phone, MapPin, Send, } from "lucide-react";
import { cn } from "@/lib/utils";
import { useToast } from "@/hooks/use-toast";
import { useState } from "react";


export const ContactSection = () => {
  return (
    <section id="contact" className="py-24 px-4 relative">
      <div className="container mx-auto max-w-3xl text-center">
        <h2 className="text-3xl md:text-4xl font-bold mb-12">
          My <span className="text-teal-500">Contact</span>
        </h2>

        {/* Kontak di tengah */}
        <div className="flex flex-col items-center justify-center space-y-8">
          
          {/* Email */}
          <div className="flex flex-col items-center">
            <div className="p-4 rounded-full bg-primary/10 mb-3">
              <Mail className="h-6 w-6 text-teal-500" />
            </div>
            <h4 className="font-medium">Email</h4>
            <a
              href="mailto:shandymaiza04@gmail.com"
              className="text-muted-foreground hover:text-teal-500 transition-colors"
            >
              shandymaiza04@gmail.com
            </a>
          </div>

          {/* Phone */}
          <div className="flex flex-col items-center">
            <div className="p-4 rounded-full bg-primary/10 mb-3">
              <Phone className="h-6 w-6 text-teal-500" />
            </div>
            <h4 className="font-medium">Phone</h4>
            <p className="text-muted-foreground">+62 812-6694-2489</p>
          </div>

          {/* Location */}
          <div className="flex flex-col items-center">
            <div className="p-4 rounded-full bg-primary/10 mb-3">
              <MapPin className="h-6 w-6 text-teal-500" />
            </div>
            <h4 className="font-medium">Location</h4>
            <p className="text-muted-foreground">Batam, Indonesia</p>
          </div>

        </div>
      </div>
    </section>
  );
};