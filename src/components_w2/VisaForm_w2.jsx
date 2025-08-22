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
      <div className="_uploadContainer_8c07k_1" style={{ marginTop: 8 }}>
        <div className="_uploadInner_8c07k_21">
          <div className="_uploadContent_8c07k_63">
            <div className="_card_2yjx2_1" role="group" aria-label="Attachment">
              <div className="_fileType_2yjx2_23">
                <img src="/@fs/C:/Users/91861/Desktop/prism/visa%20processing/src/assets/doc-pdf-48.svg" width="48" height="48" alt="pdf" />
              </div>
              <div className="_content_2yjx2_25">
                <div className="_filename_2yjx2_27">Flight Ticket.pdf</div>
                <div className="_meta_2yjx2_29"><span>11 Sep, 2023 | 12:24pm</span><span className="_dot_2yjx2_31"></span><span className="_size_2yjx2_33">13MB</span></div>
              </div>
              <div className="_download_2yjx2_35">
                <img src="/@fs/C:/Users/91861/Desktop/prism/visa%20processing/src/assets/download-28.svg" width="28" height="28" alt="download" style={{ cursor: 'pointer' }} />
              </div>
            </div>
          </div>
        </div>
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
