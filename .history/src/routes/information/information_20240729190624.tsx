import DefaultPageLayout from "src/components/layouts/default-page-layout";
import PostEditor from "src/features/posts/components/post-editor";
import './Information.css';  // Create and import a CSS file for styling

export default function Information() {
    return (
        <DefaultPageLayout title="Informasjon">
            <div className="info-content">
                <div className="main-content">
                    <PostEditor post={{
                        id: 0,
                        title: "Introduksjon/Retningslinjer",
                        text: "Velkommen som frivillig til Kronbar! Lorem ipsum dolor sit amet, consectetur adipiscing elit...",
                        date: new Date(),
                        visibility: 0,
                        poster: {
                            phone: "",
                            name: ""
                        }
                    }} />
                </div>

                <aside className="sidebar">
                    <h3>INTERN HÅNDBOK</h3>
                    <div>
                        <h4>Generelt</h4>
                        <ul>
                            <li><a href="#intro">Introduksjon/Retningslinjer</a></li>
                            <li><a href="#general-info">Generell informasjon</a></li>
                            <li><a href="#roles">Roller</a></li>
                            <li><a href="#faq">FAQ</a></li>
                        </ul>
                    </div>
                    <div>
                        <h4>Styret</h4>
                        <ul>
                            <li><a href="#meetings">Styremøter</a></li>
                            <li><a href="#economy">Økonomi</a></li>
                            <li><a href="#other">Osv..</a></li>
                        </ul>
                    </div>
                </aside>
            </div>
        </DefaultPageLayout>
    );
}
