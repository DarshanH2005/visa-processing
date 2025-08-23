import React from 'react';
import '../styles/RequiredInfo.css';
import '../styles/formControls.css';
import InitiationTypeRadio from './InitiationTypeRadio';
import PassportInfoFields from './PassportInfoFields';
import PersonalInfoFields from './PersonalInfoFields';
import AddressField from './AddressField';
import ContactInfoFields from './ContactInfoFields';
import PhoneNumberFields from './PhoneNumberFields';
import TravelInfoFields from './TravelInfoFields';
import Frame1321318109 from './Frame1321318109';
import VisaEntryOptionsRadio from './VisaEntryOptionsRadio';
import Frame1321314586 from './Frame1321314586';
import NewVisaDetailsSection from './NewVisaDetailsSection';
import Frame1321314628 from './Frame1321314628';
import Frame1321314629 from './Frame1321314629';
import AttachmentCard from './Frame1272628366_w2';

const Field = ({ label, required, children, className = '' }) => (
  <div className={`form-field ${className}`.trim()}>
    <label className="field-label">{label}{required ? <span className="required-asterisk">*</span> : null}</label>
    {children}
  </div>
);

const VisaForm = () => {
  return (
    <div className="visa-form">
      <h3 className="section-heading">Initiation Type</h3>
      <div className="row radio-row">
        <InitiationTypeRadio />
      </div>
<br />
      <h3 className="section-heading">Project Details</h3>
      <div className="row">
        <Field label="Project" required className="span-3 project-field">
          <div style={{ width: 720 }}>
            <select className="input select-input" style={{ width: '100%', maxWidth: '100%' }}>
              <option>IoT_Advanced_Features_(SRI_B)_Y2025</option>
            </select>
          </div>
        </Field>
        <br />
      </div>

      <h3 className="section-heading">Personal Information</h3>
  <PassportInfoFields />
  <div style={{ height: 12 }} />
  <PersonalInfoFields />
  <div style={{ height: 12 }} />
  <AddressField />
  <div style={{ height: 12 }} />
  <ContactInfoFields />
  <div style={{ height: 12 }} />
  <PhoneNumberFields />

  <div style={{ height: 16 }} /><br />
  <h3 className="section-heading">Travel Information</h3>
  <TravelInfoFields />
<br />
  <div style={{ height: 12 }} />
  <Frame1321318109 /><br />
  <div style={{ height: 12 }} />
  <VisaEntryOptionsRadio /><br />

  <div style={{ height: 18 }} />
  <Frame1321314586 />
  <br />

  {/* Removed Full Name, Date of Birth and Current Address fields per request */}

      {/* Removed remaining input sections (State/Emails/Mobile, Travel, Visa Information, New Visa Details)
          per request — keep Attachment and upload card below. */}

      <h3 className="section-heading">Attachment</h3>
      <div style={{ marginTop: 8 }}>
        {/* Use the local attachment/card component which imports assets relatively
            so it continues to work when sharing only this folder. */}
        <AttachmentCard
          fileName="Flight Ticket.pdf"
          datetime="11 Sep, 2023 | 12:24pm"
          size="13MB"
          onDownload={() => { /* noop or implement download */ }}
        />
      </div>
<br />
  {/* Removed New Visa Details and other inputs per request */}

    <NewVisaDetailsSection />
  <div style={{ height: 12 }} />
  <Frame1321314628 />
    <div style={{ height: 12 }} />
    <Frame1321314629 />

    </div>
  );
};

export default VisaForm;
