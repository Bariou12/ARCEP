import DownloadIcon from "@/public/icons/DownloadIcon";
import NotesIcon from "@/public/icons/NotesIcon";

interface Document {
  id: string;
  icon: string;
  title: string;
  format: string;
  size: string;
}

const documents: Document[] = [
  {
    id: "1",
    icon: "📄",
    title: "Guide du Consommateur",
    format: "PDF",
    size: "4.5 MB"
  },
  {
    id: "2",
    icon: "📄",
    title: "Modèle de Réclamation",
    format: "DOCX",
    size: "100 KB"
  },
  {
    id: "3",
    icon: "📄",
    title: "Charte du Consommateur",
    format: "PDF",
    size: "1.8 MB"
  },
  {
    id: "4",
    icon: "📄",
    title: "Droits du Consommateur",
    format: "PDF",
    size: "1.8 MB"
  }
];

export default function UsefulDocumentsSection() {
  return (
    <section className="py-16 bg-white">
      <div className="container mx-auto px-4">
        <h2 className="text-5xl font-bold text-primary mb-12">
          Documents Utiles
        </h2>

        <div className="grid md:grid-cols-4 gap-6">
          {documents.map((doc) => (
            <div
              key={doc.id}
              className="bg-[#D6F1F3] rounded-lg p-6 hover:shadow-lg transition-shadow duration-300"
            >
              <div className="w-12 h-12 bg-[#00A5D4] rounded-lg flex items-center justify-center text-2xl text-white mb-4">
                <NotesIcon/>
              </div>
              <h3 className="text-lg font-bold mb-2">
                {doc.title}
              </h3>
              <p className="text-lg text-secondary mb-4">
                {doc.format} - {doc.size}
              </p>
              <button className="w-full bg-primary text-white py-2 rounded-lg font-semibold hover:bg-primary-700 transition-colors duration-200 flex items-center justify-center gap-2">
                <DownloadIcon/>
                Télécharger
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
