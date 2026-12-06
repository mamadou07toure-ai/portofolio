import React from 'react';
import { Mail, MapPin, ArrowRight } from 'lucide-react';
import { GithubIcon, LinkedinIcon, WhatsappIcon } from '@/components/ui/Icons';
import { personalInfo } from '@/data/personal';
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
            <span className={styles.monoTag}>CONTACT &amp; COLLABORATION</span>
          </ScrollReveal>

          <ScrollReveal direction="up" delay={0.1}>
            <h1 className={styles.title}>Démarrons un projet ensemble.</h1>
          </ScrollReveal>

          <ScrollReveal direction="up" delay={0.2}>
            <p className={styles.subtitle}>
              Une idée, un besoin technique ou une opportunité ? Écrivez-moi directement par message ou via le formulaire ci-dessous.
            </p>
          </ScrollReveal>

          {/* Quick Direct Actions Strip */}
          <ScrollReveal direction="up" delay={0.25}>
            <div className={styles.quickBar}>
              <a
                href="https://wa.me/224621511877"
                target="_blank"
                rel="noopener noreferrer"
                className={styles.quickWhatsapp}
              >
                <WhatsappIcon size={18} />
                <span>WhatsApp Instantané</span>
                <ArrowRight size={14} className={styles.arrowIcon} />
              </a>

              <a
                href="mailto:mamadou07toure@gmail.com"
                className={styles.quickEmail}
              >
                <Mail size={18} />
                <span>mamadou07toure@gmail.com</span>
              </a>

              <div className={styles.quickLocation}>
                <MapPin size={16} />
                <span>Conakry, Guinée</span>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </header>

      {/* Main Contact Section */}
      <section className={styles.contentSection}>
        <div className={styles.container}>
          <div className={styles.grid}>
            {/* Left Column: Form */}
            <div className={styles.formCol}>
              <ScrollReveal direction="right">
                <div className={styles.formCard}>
                  {/* Subtle Giant Watermark */}
                  <span className={styles.cardWatermark} aria-hidden="true">
                    01
                  </span>

                  <div className={styles.cardTop}>
                    <span className={styles.formBadge}>FORMULAIRE</span>
                    <span className={styles.formNote}>Réponse rapide</span>
                  </div>

                  <ContactForm />
                </div>
              </ScrollReveal>
            </div>

            {/* Right Column: Direct Channels & Quote */}
            <div className={styles.infoCol}>
              {/* Verified Channels Card */}
              <ScrollReveal direction="left" delay={0.15}>
                <div className={styles.channelsCard}>
                  {/* Subtle Giant Watermark */}
                  <span className={styles.cardWatermark} aria-hidden="true">
                    02
                  </span>

                  <span className={styles.cardTag}>RÉSEAUX &amp; PROFILS</span>
                  <h3 className={styles.channelsTitle}>Points de Contact</h3>

                  <ul className={styles.channelsList}>
                    {/* WhatsApp Direct */}
                    <li>
                      <a
                        href="https://wa.me/224621511877"
                        target="_blank"
                        rel="noopener noreferrer"
                        className={`${styles.channelLink} ${styles.channelWhatsapp}`}
                      >
                        <div className={styles.channelIconBox}>
                          <WhatsappIcon size={20} />
                        </div>
                        <div className={styles.channelMeta}>
                          <span className={styles.channelName}>WhatsApp</span>
                          <span className={styles.channelVal}>
                            Discussion directe en un clic
                          </span>
                        </div>
                        <span className={styles.channelAction}>Ouvrir →</span>
                      </a>
                    </li>

                    {/* Professional Email */}
                    <li>
                      <a
                        href="mailto:mamadou07toure@gmail.com"
                        className={styles.channelLink}
                      >
                        <div className={styles.channelIconBox}>
                          <Mail size={20} />
                        </div>
                        <div className={styles.channelMeta}>
                          <span className={styles.channelName}>E-mail</span>
                          <span className={styles.channelVal}>
                            mamadou07toure@gmail.com
                          </span>
                        </div>
                        <span className={styles.channelAction}>Écrire →</span>
                      </a>
                    </li>

                    {/* GitHub */}
                    <li>
                      <a
                        href="https://github.com/mamadou07toure-ai"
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
                            mamadou07toure-ai
                          </span>
                        </div>
                        <span className={styles.channelAction}>Profil →</span>
                      </a>
                    </li>

                    {/* LinkedIn */}
                    <li>
                      <div className={`${styles.channelLink} ${styles.placeholderChannel}`}>
                        <div className={styles.channelIconBox}>
                          <LinkedinIcon size={20} />
                        </div>
                        <div className={styles.channelMeta}>
                          <span className={styles.channelName}>LinkedIn</span>
                          <span className={styles.channelVal}>
                            En cours d'actualisation
                          </span>
                        </div>
                        <span className={styles.placeholderTag}>Bientôt</span>
                      </div>
                    </li>
                  </ul>
                </div>
              </ScrollReveal>

              {/* Technical Conviction */}
              <ScrollReveal direction="left" delay={0.25}>
                <div className={styles.quoteCard}>
                  <p className={styles.quoteText}>
                    « Penser autrement. Construire intelligemment. Créer avec impact. »
                  </p>
                  <span className={styles.quoteSign}>— Mamadou Touré</span>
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
