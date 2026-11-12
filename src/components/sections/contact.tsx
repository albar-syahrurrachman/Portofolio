"use client";
import React from "react";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import ContactForm from "../ContactForm";
import { config } from "@/data/config";
import { SectionHeader } from "./section-header";
import SectionWrapper from "../ui/section-wrapper";

const ContactSection = () => {
  return (
    <SectionWrapper id="contact" className="py-20 max-w-5xl mx-auto px-6">
      <SectionHeader
        id="contact"
        title="Hubungi Saya"
        desc="Mari berdiskusi mengenai peluang kerja, proyek, atau sekadar bertukar ide."
        className="mb-12"
      />
      <div className="max-w-2xl mx-auto">
        <Card className="bg-card/70 backdrop-blur-sm border-border rounded-xl">
          <CardHeader>
            <CardTitle className="text-2xl font-bold">Kirim Pesan</CardTitle>
            <CardDescription className="text-sm text-muted-foreground mt-1">
              Anda juga dapat menghubungi saya langsung melalui email di{" "}
              <a
                target="_blank"
                href={`mailto:${config.email}`}
                className="font-medium text-foreground underline underline-offset-4 hover:text-primary transition-colors"
              >
                {config.email}
              </a>
              .
            </CardDescription>
          </CardHeader>
          <CardContent>
            <ContactForm />
          </CardContent>
        </Card>
      </div>
    </SectionWrapper>
  );
};

export default ContactSection;
