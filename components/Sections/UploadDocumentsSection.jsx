import CollapsibleSection from "../Form/CollapsibleSection"
import FormField from "../Form/FormField"
import UploadField from "../Form/UploadField"

export default function DocumentUploadsSection({ formData, errors, updateField }) {
  return (
    <CollapsibleSection title="Upload Documents" subtitle="Upload your educational details here" >
         <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <UploadField label="Upload CNIC or Form-B (upload front & back both)"
                        subLabel="Accepted formats: JPG, PNG, PDF | Max Size: 5MB"/>
        </div>
    </CollapsibleSection>




  )}