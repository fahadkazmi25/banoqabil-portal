import CollapsibleSection from "../Form/CollapsibleSection"
import DocumentUpload from "../Form/DocumentUpload"
// import UploadField from "../Form/UploadField"

export default function DocumentUploadsSection({ formData, errors ,removeDocument,updateDocuments}) {
  return (
    <CollapsibleSection title="Upload Documents" subtitle="Upload your educational details here" >
         <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
         <DocumentUpload 
          id="cnicFormB"
          label="Upload CNIC or Form-B (upload front & back both)"
          subLabel="Accepted formats: JPG, PNG, PDF | Max Size: 2MB"
          accept=".jpg,.jpeg,.png,.pdf"
          multiple={true}
          value={formData.documents || []}
          onChange={updateDocuments}
          onRemove={removeDocument}
          error={errors.documents}
        />
        </div>
    </CollapsibleSection>




  )}