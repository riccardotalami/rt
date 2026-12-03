import React from 'react'
import NavBar from '../components/NavBar'
import './About.css'

function About() {
    return (
        <div className='About'>
            <NavBar />
            <div className='About_Title'>
                <h1>About</h1>
            </div>
            <div className="About_Sections">
                <div className="individual_about_section">
                    <h3>Intro</h3>
                    <p className='intro_paragraph'>Welcome! I am <b>Riccardo Talami, PhD,</b> a Research Project Investigator and Research Fellow at the <b>Nanyang Technological University, Singapore (NTU)</b></p>
                    <p className='intro_paragraph'>I hold a Ph.D. in Architecture, Building and Civil Engineering from Loughborough University (United Kingdom), a Master of Science (M.Sc.) in Sustainable Buildings with a thesis developed at UC Berkeley (U.S.A), and a Bachelor of Architecture from the University IUAV of Venice (Italy). </p>
                    <p className='intro_paragraph'>My research lies at the intersection of <b>Building and Urban Science</b>, <b>Computing</b>, and <b>Environmental Science</b></p>
                    <p className='intro_paragraph'>My main research is centred on <b>data-driven, physics-informed computational building and urban intelligence and informatics.</b></p>
                    <p className='intro_paragraph'>My research outcomes are based on original research conducted via <b>computer simulations, laboratory and field studies.</b> </p>
                    
                    <p className='intro_paragraph'>This website is a space where I share my work, research insights, and resources. Whether you are an academic, professional, or enthusiast, I invite you to explore and join the conversation on shaping the future of our built environment. </p>
                </div>
                <div className="individual_about_section">
                    <h3> Research interests</h3>
                    <ul>
                     <p className='intro_paragraph'><b>Physics-informed (Design + AI + Computing)</b></p>   
                        <li>Building and Urban Performance Modelling and Simulation</li>
                        <li>Computational Building and Urban Intelligence</li>
                        <li>Building and Urban Optimization</li>
                        <li>Building and Urban Informatics</li>
                        <li>Built Environment Analytics, Decision-making and Knowledge Generation</li>
                        <li>Building and Urban Uncertainty and Resilience</li>

                    <p className='intro_paragraph'><b>Sustainable and (Design + AI + Technology)</b></p>  
                        <li>Passive Design Strategies and technologies</li>
                        <li>Smart and Circular Built Environment and sensing technologies</li>
                        <li>Urban Microclimate</li>
                    </ul>


                </div>

                <div className="individual_about_section">
                    <h3>Associations and Memberships</h3>
                    <ul>
                        <li>IBPSA-Singapore Committee Member for Electronic Communications</li>
                        <li>Professional Committee for International Building Performance Simulation Association (IBPSA-Singapore)</li>
                        <li>Student Member for International Building Performance Simulation Association (IBPSA-United Kingdom)</li>
                    </ul>
                </div>

                <div className="individual_about_section">
                    <h3>Core Skills</h3>
                    <p>Transferrable Skills</p>
                    <ul>
                        <li>Excellent journal, conference paper, and technical report writing skills</li>
                        <li>Ability to work in a team and independently</li>
                        <li>Good presentation and communication skills (verbal and written)</li>
                        <li>Ability to work in a multidisciplinary and multicultural environment</li>
                        <li>Ability to work on several projects simultaneously, with clear deadlines and under pressure</li>
                    </ul>
                    <p>Software and Technical</p>
                    <ul>
                        <li>Energy Analysis: <span className="focus">Energy Plus (Conventional, Design Builder and Open Studio Interfaces), ArchSim and Honeybee plug-ins for Grasshopper</span></li>
                        <li>Environmental, Macro-and-Micro-climate Analysis: <span className="focus">ENVI-met</span></li>
                        <li>Energy Certification: <span className="focus">Master Clima 11300</span></li>
                        <li>Solar and Environmental Analysis: <span className="focus">Ecotect, Climate Consultant</span></li>
                        <li>Daylight Analysis: <span className="focus">Radiance (DIVA and Ladybug interfaces)</span></li>
                        <li>Parametric Modeling: <span className="focus">Rhinoceros/Grasshopper, Dynamo</span></li>
                        <li>Statistics and Data Science: <span className="focus">R</span></li>
                        <li>Programming: <span className="focus">Python, Java</span></li>
                        <li>Environmental Sensors: <span className="focus">HOBO products, DustTrak™ DRX Aerosol Monitor 8534, XL2 Audio and Acoustic Analyzer, VelociCalc Multi-Function Ventilation Meter 9565, RAE Systems ppbRAE 3000+ Portable Handheld VOC Monitor, Testo Luxmeter</span></li>
                        <li>Microcontrollers: <span className="focus">Raspberry Pi, Arduino</span></li>
                        <li>Architecture/Engineering Drafting and Modeling: <span className="focus">AutoCAD, ArchiCAD, Revit, SketchUp, Rhinoceros</span></li>
                        <li>Graphic and Editing: <span className="focus">Photoshop, Illustrator, InDesign</span></li>
                        <li>General: <span className="focus">Microsoft Office package</span></li>
                    </ul>
                    <p>Certifications/Courses</p>
                    <ul>
                        <li>Certified Peer Reviewer Course from Elsevier, <span className="focus">January 8-9 2020</span></li>
                        <li>Grasshopper Level 1 course from McNeel, <span className="focus">12 hours, January 25-29 2021</span></li>
                        <li>Grasshopper Level 2 course from McNeel, <span className="focus">18 hours, January 25-29 2021</span></li>
                    </ul>
                    <p>Languages</p>
                    <ul>
                        <li>English: <span className="focus">Full Professional Proficiency</span></li>
                        <li>Italian: <span className="focus">Native Proficiency</span></li>
                        <li>French: <span className="focus">Elementary Proficiency</span></li>
                        <li>Spanish: <span className="focus">Elementary Proficiency</span></li>
                    </ul>
                </div>

                <div className="individual_about_section">
                    <h3>Awards</h3>
                    <ul>
                        <li>UK Engineering and Physical Sciences Research Council Scholarship, Engineering and Physical Sciences Research Council (2019 - 2022)</li>
                        <li>Winner of Best Poster Award for “Subjective and Measured Evidence for Residential Lighting Metrics in the Tropics” (in collaboration with Jakubiec, J. Alstan; Srisamranrungruang, Thanyalak; Kong, Zhe; Quek, Geraldine), 16th International IBPSA Conference (2019).</li>
                    </ul>
                </div>
            </div>
        </div>
    )
}

export default About