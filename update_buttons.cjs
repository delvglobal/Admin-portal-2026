const fs = require('fs');
const path = require('path');

const dir = path.join(__dirname, 'src/pages/Profile/components');
const files = fs.readdirSync(dir).filter(f => f.endsWith('.tsx'));

const saveDraftButton = `
        <button type="button" className="px-6 py-2.5 bg-white text-gray-700 font-medium rounded-lg hover:bg-gray-50 transition-colors shadow-sm border border-gray-200">
          Save Draft
        </button>`;

const saveAndContinueButton = `
        <button 
          onClick={onNext}
          type="button" 
          className="px-6 py-2.5 bg-primary text-white font-medium rounded-lg hover:bg-orange-600 text-center transition-colors shadow-sm"
        >
          Save & Continue
        </button>`;

files.forEach(file => {
  if (file === 'PersonalInfo.tsx' || file === 'Skills.tsx') {
    return; // Already manually done
  }
  
  let content = fs.readFileSync(path.join(dir, file), 'utf8');
  
  // Replace the component signature to include onNext
  const name = file.replace('.tsx', '');
  const r1 = new RegExp(`export function ${name}\\(\\)\\s*\\{`);
  content = content.replace(r1, `interface Props { onNext?: () => void; }\n\nexport function ${name}({ onNext }: Props) {`);

  // Replace Save Changes or Save Video buttons
  const r2 = /<button[^>]*?>\s*Save (?:Changes|Video)\s*<\/button>/;
  content = content.replace(r2, saveDraftButton + saveAndContinueButton);

  fs.writeFileSync(path.join(dir, file), content);
});
console.log('done');
