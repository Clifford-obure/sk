import { useCallback } from "react";
import jsPDF from "jspdf";
import html2canvas from "html2canvas";

const useCVGenerator = () => {
  const generateCV = useCallback(async () => {
    // Create a temporary div to hold the CV content
    const cvContent = document.createElement("div");
    cvContent.style.width = "210mm";
    cvContent.style.height = "297mm";
    cvContent.style.padding = "20mm";
    cvContent.style.backgroundColor = "white";
    cvContent.style.color = "black";
    cvContent.style.fontFamily = "Inter, sans-serif";
    cvContent.style.fontSize = "12px";
    cvContent.style.lineHeight = "1.6";
    cvContent.style.position = "absolute";
    cvContent.style.left = "-9999px";
    cvContent.style.top = "0";

    // CV Content
    cvContent.innerHTML = `
      <div style="max-width: 100%;">
        <!-- Header -->
        <div style="text-align: center; margin-bottom: 30px; border-bottom: 3px solid #b89a78; padding-bottom: 20px;">
          <h1 style="font-size: 32px; font-weight: bold; color: #b89a78; margin: 0; margin-bottom: 10px;">S.K WAWERU</h1>
          <h2 style="font-size: 18px; font-weight: 600; color: #6991b9; margin: 0; margin-bottom: 5px;">Trial Advocate & Dispute Resolution Expert</h2>
          <p style="font-size: 14px; color: #666; margin: 0;">Managing Partner at Kamuti Waweru & Company Advocates</p>
        </div>

        <!-- Contact Information -->
        <div style="display: flex; justify-content: space-between; margin-bottom: 30px; background-color: #f8f6f3; padding: 15px; border-radius: 8px;">
          <div>
            <p style="margin: 5px 0; font-weight: 600;">📞 Phone: 072 5766 457</p>
            <p style="margin: 5px 0; font-weight: 600;">📧 Email: sk@skwaweru.com</p>
          </div>
          <div>
            <p style="margin: 5px 0; font-weight: 600;">🌐 Website: www.skwaweru.com</p>
            <p style="margin: 5px 0; font-weight: 600;">📍 Location: Nairobi, Kenya</p>
          </div>
        </div>

        <!-- Professional Summary -->
        <div style="margin-bottom: 30px;">
          <h3 style="font-size: 20px; font-weight: bold; color: #b89a78; border-bottom: 2px solid #b89a78; padding-bottom: 5px; margin-bottom: 15px;">PROFESSIONAL SUMMARY</h3>
          <p style="text-align: justify; margin: 0;">
            A distinguished legal professional with over 10 years of outstanding experience in trial advocacy and dispute resolution, 
            specializing in complex commercial litigation and arbitration. Managing Partner at Kamuti Waweru & Company Advocates, 
            a leading law firm specializing in commercial law, dispute resolution, and corporate governance. 
            With a proven track record of success in high-stakes litigation and complex commercial transactions, 
            S.K has established himself as a trusted advisor to major corporations, financial institutions, and government entities.
          </p>
        </div>

        <!-- Core Competencies -->
        <div style="margin-bottom: 30px;">
          <h3 style="font-size: 20px; font-weight: bold; color: #b89a78; border-bottom: 2px solid #b89a78; padding-bottom: 5px; margin-bottom: 15px;">CORE COMPETENCIES</h3>
          <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 15px;">
            <div>
              <h4 style="font-weight: bold; color: #6991b9; margin-bottom: 8px;">• Commercial Litigation</h4>
              <p style="margin: 0; font-size: 11px;">Specialized in complex commercial disputes, contract litigation, and corporate governance matters</p>
            </div>
            <div>
              <h4 style="font-weight: bold; color: #6991b9; margin-bottom: 8px;">• Trial Advocacy</h4>
              <p style="margin: 0; font-size: 11px;">Expert trial advocate with extensive experience in high-stakes litigation and civil proceedings</p>
            </div>
            <div>
              <h4 style="font-weight: bold; color: #6991b9; margin-bottom: 8px;">• Dispute Resolution</h4>
              <p style="margin: 0; font-size: 11px;">Certified mediator and arbitrator specializing in alternative dispute resolution methods</p>
            </div>
            <div>
              <h4 style="font-weight: bold; color: #6991b9; margin-bottom: 8px;">• Corporate Law</h4>
              <p style="margin: 0; font-size: 11px;">Comprehensive corporate legal services including mergers & acquisitions and regulatory compliance</p>
            </div>
          </div>
        </div>

        <!-- Professional Experience -->
        <div style="margin-bottom: 30px;">
          <h3 style="font-size: 20px; font-weight: bold; color: #b89a78; border-bottom: 2px solid #b89a78; padding-bottom: 5px; margin-bottom: 15px;">PROFESSIONAL EXPERIENCE</h3>
          
          <div style="margin-bottom: 20px;">
            <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 8px;">
              <h4 style="font-weight: bold; color: #6991b9; margin: 0;">Managing Partner</h4>
              <span style="font-weight: 600; color: #666;">Present</span>
            </div>
            <p style="font-weight: 600; color: #333; margin: 0; margin-bottom: 5px;">Kamuti Waweru & Company Advocates</p>
            <p style="margin: 0; font-size: 11px;">Leading the firm with strategic vision and managing all aspects of legal practice.</p>
          </div>

          <div style="margin-bottom: 20px;">
            <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 8px;">
              <h4 style="font-weight: bold; color: #6991b9; margin: 0;">Partner</h4>
              <span style="font-weight: 600; color: #666;">2018 - 2022</span>
            </div>
            <p style="font-weight: 600; color: #333; margin: 0; margin-bottom: 5px;">Muraguri Muigai Waweru and Company Advocates</p>
            <p style="margin: 0; font-size: 11px;">Collaborated on complex legal cases and provided expert counsel to clients.</p>
          </div>

          <div style="margin-bottom: 20px;">
            <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 8px;">
              <h4 style="font-weight: bold; color: #6991b9; margin: 0;">Associate</h4>
              <span style="font-weight: 600; color: #666;">2015 - 2018</span>
            </div>
            <p style="font-weight: 600; color: #333; margin: 0; margin-bottom: 5px;">Kange the and Company Advocates</p>
            <p style="margin: 0; font-size: 11px;">Handled various legal matters and gained extensive courtroom experience.</p>
          </div>
        </div>

        <!-- Leadership Positions -->
        <div style="margin-bottom: 30px;">
          <h3 style="font-size: 20px; font-weight: bold; color: #b89a78; border-bottom: 2px solid #b89a78; padding-bottom: 5px; margin-bottom: 15px;">LEADERSHIP POSITIONS</h3>
          <div style="margin-bottom: 15px;">
            <h4 style="font-weight: bold; color: #6991b9; margin: 0; margin-bottom: 5px;">• Co-Founder - Kenya Synergies</h4>
            <p style="margin: 0; font-size: 11px;">Leading strategic initiatives and business development.</p>
          </div>
          <div style="margin-bottom: 15px;">
            <h4 style="font-weight: bold; color: #6991b9; margin: 0; margin-bottom: 5px;">• Co-ordinator - K.S Groups</h4>
            <p style="margin: 0; font-size: 11px;">Coordinating group activities and managing team dynamics.</p>
          </div>
          <div style="margin-bottom: 15px;">
            <h4 style="font-weight: bold; color: #6991b9; margin: 0; margin-bottom: 5px;">• President - BNI ApnP Chapter (Mar 2020 - Sep 2020)</h4>
            <p style="margin: 0; font-size: 11px;">2 TIME PRESIDENT - Led the chapter to unprecedented growth.</p>
          </div>
        </div>

        <!-- Education & Qualifications -->
        <div style="margin-bottom: 30px;">
          <h3 style="font-size: 20px; font-weight: bold; color: #b89a78; border-bottom: 2px solid #b89a78; padding-bottom: 5px; margin-bottom: 15px;">EDUCATION & QUALIFICATIONS</h3>
          <ul style="margin: 0; padding-left: 20px;">
            <li style="margin-bottom: 8px;">Bachelor of Laws (LLB) - University of Nairobi</li>
            <li style="margin-bottom: 8px;">Postgraduate Diploma in Law - Kenya School of Law</li>
            <li style="margin-bottom: 8px;">Master of Laws (LLM) - University of London</li>
            <li style="margin-bottom: 8px;">Certified Mediator - Chartered Institute of Arbitrators</li>
          </ul>
        </div>

        <!-- Professional Memberships -->
        <div style="margin-bottom: 30px;">
          <h3 style="font-size: 20px; font-weight: bold; color: #b89a78; border-bottom: 2px solid #b89a78; padding-bottom: 5px; margin-bottom: 15px;">PROFESSIONAL MEMBERSHIPS</h3>
          <ul style="margin: 0; padding-left: 20px;">
            <li style="margin-bottom: 5px;">Law Society of Kenya</li>
            <li style="margin-bottom: 5px;">East African Law Society of Kenya</li>
          </ul>
        </div>

        <!-- Board Memberships -->
        <div style="margin-bottom: 30px;">
          <h3 style="font-size: 20px; font-weight: bold; color: #b89a78; border-bottom: 2px solid #b89a78; padding-bottom: 5px; margin-bottom: 15px;">BOARD MEMBERSHIPS</h3>
          <ul style="margin: 0; padding-left: 20px;">
            <li style="margin-bottom: 5px;">Kamuti Waweru and Company Advocates</li>
            <li style="margin-bottom: 5px;">Cuda Security and Logistics Services Ltd</li>
            <li style="margin-bottom: 5px;">Made in Kenya Alpha Omega Services Ltd</li>
            <li style="margin-bottom: 5px;">Mali Two Five Four</li>
          </ul>
        </div>

        <!-- Key Achievements -->
        <div style="margin-bottom: 30px;">
          <h3 style="font-size: 20px; font-weight: bold; color: #b89a78; border-bottom: 2px solid #b89a78; padding-bottom: 5px; margin-bottom: 15px;">KEY ACHIEVEMENTS</h3>
          <div style="display: grid; grid-template-columns: 1fr 1fr 1fr; gap: 15px; text-align: center;">
            <div style="background-color: #f8f6f3; padding: 15px; border-radius: 8px;">
              <h4 style="font-size: 24px; font-weight: bold; color: #b89a78; margin: 0; margin-bottom: 5px;">10+</h4>
              <p style="margin: 0; font-size: 11px; font-weight: 600;">Years of Experience</p>
            </div>
            <div style="background-color: #f0f4f8; padding: 15px; border-radius: 8px;">
              <h4 style="font-size: 24px; font-weight: bold; color: #6991b9; margin: 0; margin-bottom: 5px;">Numerous</h4>
              <p style="margin: 0; font-size: 11px; font-weight: 600;">Cases Handled</p>
            </div>
            <div style="background-color: #f8f6f3; padding: 15px; border-radius: 8px;">
              <h4 style="font-size: 24px; font-weight: bold; color: #b89a78; margin: 0; margin-bottom: 5px;">Exceptional</h4>
              <p style="margin: 0; font-size: 11px; font-weight: 600;">Success Rate</p>
            </div>
          </div>
        </div>

        <!-- Awards & Recognition -->
        <div style="margin-bottom: 30px;">
          <h3 style="font-size: 20px; font-weight: bold; color: #b89a78; border-bottom: 2px solid #b89a78; padding-bottom: 5px; margin-bottom: 15px;">AWARDS & RECOGNITION</h3>
          <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 15px;">
            <div>
              <h4 style="font-weight: bold; color: #6991b9; margin: 0; margin-bottom: 5px;">2011 - BEST MALE ORALIST</h4>
              <p style="margin: 0; font-size: 11px;">Kenya School of Law</p>
            </div>
            <div>
              <h4 style="font-weight: bold; color: #6991b9; margin: 0; margin-bottom: 5px;">2012 - CERTIFICATE OF PARTICIPATION</h4>
              <p style="margin: 0; font-size: 11px;">Philip C. Jessup International Moot Court Competition, Washington D.C</p>
            </div>
            <div>
              <h4 style="font-weight: bold; color: #6991b9; margin: 0; margin-bottom: 5px;">2016 - CERTIFICATE OF ACHIEVEMENT</h4>
              <p style="margin: 0; font-size: 11px;">INsight, School of Leaders, Level 123</p>
            </div>
            <div>
              <h4 style="font-weight: bold; color: #6991b9; margin: 0; margin-bottom: 5px;">2018 - EXECUTIVE EDUCATION</h4>
              <p style="margin: 0; font-size: 11px;">Strathmore Business School</p>
            </div>
          </div>
        </div>

        <!-- Core Values -->
        <div style="margin-bottom: 30px;">
          <h3 style="font-size: 20px; font-weight: bold; color: #b89a78; border-bottom: 2px solid #b89a78; padding-bottom: 5px; margin-bottom: 15px;">CORE VALUES</h3>
          <div style="display: flex; justify-content: space-between;">
            <span style="background-color: #b89a78; color: white; padding: 8px 15px; border-radius: 20px; font-weight: 600;">Integrity</span>
            <span style="background-color: #6991b9; color: white; padding: 8px 15px; border-radius: 20px; font-weight: 600;">Excellence</span>
            <span style="background-color: #b89a78; color: white; padding: 8px 15px; border-radius: 20px; font-weight: 600;">Client Focus</span>
            <span style="background-color: #6991b9; color: white; padding: 8px 15px; border-radius: 20px; font-weight: 600;">Innovation</span>
          </div>
        </div>
      </div>
    `;

    // Add the CV content to the document
    document.body.appendChild(cvContent);

    try {
      // Convert the CV content to canvas
      const canvas = await html2canvas(cvContent, {
        scale: 2,
        useCORS: true,
        allowTaint: true,
        backgroundColor: "#ffffff",
      });

      // Create PDF
      const imgData = canvas.toDataURL("image/png");
      const pdf = new jsPDF("p", "mm", "a4");
      const imgWidth = 210;
      const pageHeight = 295;
      const imgHeight = (canvas.height * imgWidth) / canvas.width;
      let heightLeft = imgHeight;

      let position = 0;

      pdf.addImage(imgData, "PNG", 0, position, imgWidth, imgHeight);
      heightLeft -= pageHeight;

      while (heightLeft >= 0) {
        position = heightLeft - imgHeight;
        pdf.addPage();
        pdf.addImage(imgData, "PNG", 0, position, imgWidth, imgHeight);
        heightLeft -= pageHeight;
      }

      // Save the PDF
      pdf.save("S.K_Waweru_CV.pdf");
    } catch (error) {
      console.error("Error generating PDF:", error);
      alert("Error generating PDF. Please try again.");
    } finally {
      // Clean up
      document.body.removeChild(cvContent);
    }
  }, []);

  return { generateCV };
};

export default useCVGenerator;
