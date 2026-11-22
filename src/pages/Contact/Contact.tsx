import React from 'react';
import { MessageCircle, Mail, MapPin, Sparkles } from 'lucide-react';
import { GithubIcon, LinkedinIcon } from '@/components/ui/Icons';
import { contactTexts, personalInfo } from '@/data/personal';
import { ContactForm } from '@/components/ui/ContactForm/ContactForm';
import { ScrollReveal } from '@/components/animations/ScrollReveal/ScrollReveal';
import styles from './Contact.module.scss';

export const Contact: React.FC = () => {
  return (
    <div className={styles.page}>
      {/* Header */}
      <header className={styles.heroHeader}>
        <div className={styles.container}>
          <ScrollReveal direction="down">
            <span className={styles.monoTag}>// OUVRONS LA DISCUSSION</span>
          </ScrollReveal>

          <ScrollReveal direction="up" delay={0.1}>
            <h1 className={styles.title}>{contactTexts.title}</h1>
          </ScrollReveal>

          <ScrollReveal direction="up" delay={0.2}>
            <p className={styles.subtitle}>{contactTexts.subtitle}</p>
          </ScrollReveal>
        </div>
      </header>

      {/* Main Contact Grid */}
      <section className={styles.contentSection}>
        <div className={styles.container}>
          <div className={styles.grid}>
            {/* Left Column: Form */}
            <div className={styles.formCol}>
              <ScrollReveal direction="right">
                <div className={styles.formCard}>
                  <div className={styles.cardTop}>
                    <span className={styles.formBadge}>FORMULAIRE DIRECT</span>
                    <span className={styles.formNote}>Réponse sous 24 à 48 heures</span>
                  </div>

                  <ContactForm />
                </div>
              </ScrollReveal>
            </div>

            {/* Right Column: Direct Channels & Status */}
            <div className={styles.infoCol}>
              {/* Status & Location Card */}
              <ScrollReveal direction="left" delay={0.1}>
                <div className={styles.infoCard}>
                  <div className={styles.infoRow}>
                    <MapPin size={20} className={styles.infoIcon} />
                    <div>
                      <span className={styles.infoLabel}>LOCALISATION</span>
                      <p className={styles.infoValue}>{personalInfo.location}</p>
                    </div>
                  </div>

                  <div className={styles.infoRow}>
                    <Sparkles size={20} className={styles.infoIcon} />
                    <div>
                      <span className={styles.infoLabel}>DISPONIBILITÉ ACTUELLE</span>
                      <p className={styles.infoValue}>{personalInfo.availability}</p>
                    </div>
                  </div>
                </div>
              </ScrollReveal>

              {/* Verified Channels Card */}
              <ScrollReveal direction="left" delay={0.2}>
                <div className={styles.channelsCard}>
                  <span className={styles.cardTag}>CANAUX &amp; RÉSEAUX</span>
                  <h3 className={styles.channelsTitle}>Points de Contact</h3>

                  <ul className={styles.channelsList}>
                    {/* GitHub (Verified Link) */}
                    <li>
                      <a
                        href="https://github.com/mamadou07toure07-ai"
                        target="_blank"
                        rel="noopener noreferrer"
                        className={styles.channelLink}
                      >
                        <div className={styles.channelIconBox}>
                          <GithubIcon size={20} />
                        </div>
                        <div className={styles.channelMeta}>
                          <span className={styles.channelName}>GitHub</span>
                          <span className={styles.channelVal}>
                            github.com/mamadou07toure07-ai
                          </span>
                        </div>
                        <span className={styles.channelAction}>Ouvrir →</span>
                      </a>
                    </li>

                    {/* WhatsApp (Placeholder) */}
                    <li>
                      <div className={`${styles.channelLink} ${styles.placeholderChannel}`}>
                        <div className={styles.channelIconBox}>
                          <MessageCircle size={20} />
                        </div>
                        <div className={styles.channelMeta}>
                          <span className={styles.channelName}>WhatsApp</span>
                          <span className={styles.channelVal}>
                            Numéro professionnel bientôt disponible
                          </span>
                        </div>
                        <span className={styles.placeholderTag}>À venir</span>
                      </div>
                    </li>

                    {/* LinkedIn (Placeholder) */}
                    <li>
                      <div className={`${styles.channelLink} ${styles.placeholderChannel}`}>
                        <div className={styles.channelIconBox}>
                          <LinkedinIcon size={20} />
                        </div>
                        <div className={styles.channelMeta}>
                          <span className={styles.channelName}>LinkedIn</span>
                          <span className={styles.channelVal}>
                            Profil professionnel en cours d'actualisation
                          </span>
                        </div>
                        <span className={styles.placeholderTag}>À venir</span>
                      </div>
                    </li>

                    {/* Professional Email (Placeholder) */}
                    <li>
                      <div className={`${styles.channelLink} ${styles.placeholderChannel}`}>
                        <div className={styles.channelIconBox}>
                          <Mail size={20} />
                        </div>
                        <div className={styles.channelMeta}>
                          <span className={styles.channelName}>E-mail Professionnel</span>
                          <span className={styles.channelVal}>
                            Adresse officielle bientôt publiée
                          </span>
                        </div>
                        <span className={styles.placeholderTag}>Formulaire actif</span>
                      </div>
                    </li>
                  </ul>
                </div>
              </ScrollReveal>

              {/* Editorial Quote Card */}
              <ScrollReveal direction="left" delay={0.3}>
                <div className={styles.quoteCard}>
                  <p className={styles.quoteText}>
                    « Penser autrement. Construire intelligemment. Créer avec impact. »
                  </p>
                  <span className={styles.quoteSign}>— M.TOURE · Mamadou Touré</span>
                </div>
              </ScrollReveal>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Contact;
