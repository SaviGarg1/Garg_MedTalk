// Chatbot functionality
document.addEventListener('DOMContentLoaded', function() {
    // Only initialize chatbot on treatment page
    if (document.getElementById('chatbot')) {
        const chatMessages = document.getElementById('chat-messages');
        const chatInput = document.getElementById('chat-input');
        const sendButton = document.getElementById('send-button');
        const typingIndicator = document.querySelector('.typing-indicator');

        const knowledgeBase = [
            {
                topics: ['cbc', 'complete blood count'],
                answer: 'A Complete Blood Count (CBC) measures red blood cells, white blood cells, hemoglobin, and platelets. It helps screen for infections, anemia, immune disorders, and chronic diseases.'
            },
            {
                topics: ['hello', 'hi', 'hey', 'greetings'],
                answer: 'Hello! I answer questions using content from the MedTalk website. Ask me about CBC tests, reference ranges, or treatment options.'
            },
            {
                topics: ['bye', 'goodbye', 'see you', 'later'],
                answer: 'Goodbye! If you have more CBC questions later, return to MedTalk and I will help using the website information.'
            },
            {
                topics: ['thank you', 'thanks', 'thankyou', 'thx'],
                answer: 'You’re welcome! I’m here to help explain CBC results using MedTalk content whenever you need it.'
            },
            {
                topics: ['hemoglobin', 'hgb', 'oxygen'],
                answer: 'Hemoglobin is a protein in red blood cells that carries oxygen. Low levels indicate anemia and fatigue, while high levels may suggest dehydration, smoking, or lung disease.'
            },
            {
                topics: ['rbc', 'red blood cell', 'red blood cells'],
                answer: 'RBC count measures the total number of red blood cells. Low values suggest anemia or deficiencies, and high values may indicate dehydration or chronic hypoxia.'
            },
            {
                topics: ['hematocrit', 'hct'],
                answer: 'Hematocrit measures the percentage of blood made up of red blood cells. Low values often suggest anemia or blood loss, while high values may indicate dehydration or thickened blood.'
            },
            {
                topics: ['wbc', 'white blood cell', 'white blood cells'],
                answer: 'Total WBC count measures immune system activity. High values often indicate infection or inflammation, while low values may suggest a weakened immune system or bone marrow problems.'
            },
            {
                topics: ['platelet', 'platelets', 'plt'],
                answer: 'Platelet count assesses blood clotting capability. Low counts increase bleeding risk, while high counts may raise the risk of blood clots.'
            },
            {
                topics: ['mcv', 'mean corpuscular volume'],
                answer: 'MCV measures the average size of red blood cells and helps classify anemia. Low MCV often indicates iron deficiency; high MCV suggests vitamin B12 or folate deficiency.'
            },
            {
                topics: ['mch', 'mean corpuscular hemoglobin'],
                answer: 'MCH indicates the amount of hemoglobin per red blood cell and helps identify the severity and type of anemia.'
            },
            {
                topics: ['mchc'],
                answer: 'MCHC measures hemoglobin concentration in red blood cells. Low values suggest iron-deficiency anemia, while high values may be linked to inherited disorders.'
            },
            {
                topics: ['anemia'],
                answer: 'Anemia is associated with low hemoglobin and RBC count, leading to fatigue, weakness, and shortness of breath.'
            },
            {
                topics: ['infection'],
                answer: 'Elevated white blood cell counts often indicate bacterial or viral infections and immune system response.'
            },
            {
                topics: ['dehydration'],
                answer: 'Dehydration can falsely elevate hemoglobin and hematocrit values due to reduced plasma volume. Proper hydration can often normalize CBC values.'
            },
            {
                topics: ['iron deficiency'],
                answer: 'Iron deficiency commonly causes low MCV and MCH values, leading to microcytic anemia.'
            },
            {
                topics: ['leukemia'],
                answer: 'Leukemia can cause extremely high or low white blood cell counts and abnormal cell development seen on a CBC.'
            },
            {
                topics: ['thrombocytopenia'],
                answer: 'Thrombocytopenia involves low platelet counts, increasing the risk of bruising and uncontrolled bleeding.'
            },
            {
                topics: ['bone marrow', 'bone marrow disorder'],
                answer: 'Bone marrow disorders can disrupt production of red cells, white cells, and platelets, affecting all CBC values.'
            },
            {
                topics: ['treatment', 'treatments'],
                answer: 'Treatment depends on which CBC values are abnormal and the underlying cause. Medications, hydration, transfusions, long-term therapy, and nutrition each correct different physiological pathways to support normal blood production and immune function.'
            },
            {
                topics: ['medication', 'medications', 'antibiotic', 'anti-inflammatory', 'immune-modulating'],
                answer: 'Medications are used when CBC abnormalities stem from infection, inflammation, or bone marrow dysfunction. Antibiotics target bacterial infection to lower WBC-driven inflammation, while immune-modulating drugs manage autoimmune processes and support normal blood cell production in the marrow.'
            },
            {
                topics: ['hydration', 'fluids', 'fluid management'],
                answer: 'Hydration changes plasma volume and affects measured concentrations of hemoglobin and hematocrit. Restoring fluid balance dilutes blood plasma so red cell mass is measured more accurately, which can normalize falsely elevated values caused by dehydration.'
            },
            {
                topics: ['transfusion', 'blood transfusion'],
                answer: 'Blood transfusions directly replace red blood cells and hemoglobin in severe anemia or acute blood loss. This increases oxygen-carrying capacity immediately and supports tissues while the body recovers or while underlying causes are treated.'
            },
            {
                topics: ['long-term', 'specialized treatment', 'chemotherapy', 'immunotherapy', 'bone marrow stimulation'],
                answer: 'Long-term or specialized treatment is needed for chronic conditions like leukemia, bone marrow disorders, or autoimmune disease. These therapies work by altering cell growth, reducing abnormal immune responses, or stimulating the marrow to produce healthy blood cells over time.'
            },
            {
                topics: ['diet', 'dietary', 'nutritional', 'supplements', 'iron', 'b12', 'folate'],
                answer: 'Dietary and nutritional treatment supports red blood cell production through vitamins and minerals. Iron, vitamin B12, and folate are essential cofactors in DNA synthesis and hemoglobin formation, so correcting deficiencies helps the marrow make healthy red blood cells.'
            },
            {
                topics: ['range', 'reference range', 'normal range'],
                answer: 'Reference ranges are general guidelines. A result slightly outside the normal range does not always indicate illness. Doctors interpret CBC results alongside symptoms, medical history, and other laboratory findings.'
            },
            {
                topics: ['microcytic', 'microcytic anemia'],
                answer: 'Microcytic anemia involves small red blood cells (low MCV). It is commonly caused by iron deficiency, chronic disease, or thalassemia, where the body cannot produce adequate hemoglobin.'
            },
            {
                topics: ['macrocytic', 'macrocytic anemia'],
                answer: 'Macrocytic anemia involves large red blood cells (high MCV). It is often caused by vitamin B12 or folate deficiency, which impairs DNA synthesis and slows cell division.'
            },
            {
                topics: ['normocytic', 'normocytic anemia'],
                answer: 'Normocytic anemia involves normal-sized red blood cells but fewer of them (low RBC with normal MCV). It can result from acute blood loss, hemolysis, or bone marrow failure.'
            },
            {
                topics: ['hemolysis', 'hemolytic'],
                answer: 'Hemolysis is the breakdown of red blood cells, which releases hemoglobin into the bloodstream. It can occur due to autoimmune disease, infections, or inherited red cell disorders.'
            },
            {
                topics: ['b12', 'vitamin b12', 'cobalamin'],
                answer: 'Vitamin B12 is essential for DNA synthesis and myelin formation. Deficiency causes macrocytic anemia, nerve damage, and fatigue. It is found in animal products and must be absorbed in the intestines.'
            },
            {
                topics: ['folate', 'folic acid', 'folate deficiency'],
                answer: 'Folate is a B vitamin needed for cell division and DNA synthesis. Deficiency causes macrocytic anemia and is common in pregnancy, alcoholism, and malabsorption disorders.'
            },
            {
                topics: ['thalassemia'],
                answer: 'Thalassemia is an inherited disorder where hemoglobin is abnormal, leading to anemia, organ damage, and need for transfusions. It is more common in Mediterranean, African, and Asian populations.'
            },
            {
                topics: ['sickle cell', 'sickle'],
                answer: 'Sickle cell disease is an inherited disorder where red blood cells become rigid and crescent-shaped, blocking blood vessels and causing pain, organ damage, and hemolytic anemia.'
            },
            {
                topics: ['polycythemia', 'polycythemia vera'],
                answer: 'Polycythemia vera is a bone marrow disorder where too many red blood cells are produced, thickening the blood and increasing the risk of clots and bleeding.'
            },
            {
                topics: ['myelodysplastic', 'mds'],
                answer: 'Myelodysplastic syndromes (MDS) are bone marrow disorders where blood cell production is ineffective, leading to cytopenias and risk of progression to leukemia.'
            },
            {
                topics: ['lymphocytosis', 'elevated lymphocytes'],
                answer: 'High lymphocyte count can indicate viral infection, lymphocytic leukemia, or autoimmune disease. It reflects immune system activation or abnormal lymphocyte production.'
            },
            {
                topics: ['neutrophil', 'neutrophilia', 'high neutrophils'],
                answer: 'High neutrophil count often indicates bacterial infection, inflammation, stress, or leukemia. Neutrophils are the most common type of white blood cell that fight bacterial infections.'
            },
            {
                topics: ['eosinophil', 'eosinophilia', 'high eosinophils'],
                answer: 'Elevated eosinophils often indicate allergic reactions, parasitic infections, or eosinophilic disorders. They are specialized white blood cells that defend against parasites and allergic responses.'
            },
            {
                topics: ['basophil', 'high basophils'],
                answer: 'High basophil count is rare and can indicate allergic reaction, leukemia, or chronic myeloid leukemia. Basophils release histamine and help regulate immune and allergic responses.'
            },
            {
                topics: ['monocyte', 'monocytosis', 'high monocytes'],
                answer: 'Elevated monocytes indicate chronic infection, inflammation, autoimmune disease, or monocytic leukemia. Monocytes differentiate into macrophages that clean up cellular debris and pathogens.'
            },
            {
                topics: ['left shift'],
                answer: 'Left shift means more immature white blood cells are circulating, indicating severe infection or leukemia. It reflects bone marrow mobilization of neutrophil reserves.'
            },
            {
                topics: ['band cell', 'bands'],
                answer: 'Band cells are immature neutrophils. Elevated bands (left shift) suggest acute infection or bone marrow stress, as the marrow releases immature cells to fight infection.'
            },
            {
                topics: ['blasts', 'leukemic blast'],
                answer: 'Blasts are immature blood cells. Finding blasts in CBC indicates leukemia or severe bone marrow stress and requires urgent medical evaluation.'
            },
            {
                topics: ['reticulocyte', 'retic', 'reticulocytes'],
                answer: 'Reticulocytes are young red blood cells still developing in the bone marrow. High reticulocytes indicate bone marrow response to anemia, while low reticulocytes suggest bone marrow failure.'
            },
            {
                topics: ['mpv', 'mean platelet volume'],
                answer: 'MPV measures average platelet size. High MPV may indicate active platelet production or Bernard-Soulier syndrome, while low MPV can occur with aplastic anemia.'
            },
            {
                topics: ['pdw', 'platelet distribution width'],
                answer: 'PDW measures variation in platelet size. Abnormal PDW can indicate immune thrombocytopenia, myelodysplasia, or other platelet disorders.'
            },
            {
                topics: ['hemolytic anemia', 'autoimmune hemolytic'],
                answer: 'Autoimmune hemolytic anemia occurs when the immune system destroys red blood cells. It shows high reticulocytes, high bilirubin, and low haptoglobin in response to hemolysis.'
            },
            {
                topics: ['transfusion reaction'],
                answer: 'Transfusion reactions can cause hemolysis and abnormal CBC values. Acute reactions show hemoglobinuria and hemolysis, while delayed reactions appear days to weeks after transfusion.'
            },
            {
                topics: ['cold agglutinin'],
                answer: 'Cold agglutinin disease causes red blood cell clumping in cold temperatures, leading to hemolytic anemia and false low RBC counts due to agglutination artifacts.'
            },
            {
                topics: ['g6pd', 'glucose-6-phosphate dehydrogenase'],
                answer: 'G6PD deficiency is an inherited enzyme disorder causing hemolysis when exposed to certain medications, infections, or fava beans. It is more common in males from Mediterranean and African descent.'
            },
            {
                topics: ['aplastic anemia', 'bone marrow failure'],
                answer: 'Aplastic anemia is bone marrow failure where all blood cell lines are low (pancytopenia). It can be caused by autoimmune destruction, drugs, infections, or idiopathic factors.'
            },
            {
                topics: ['pancytopenia'],
                answer: 'Pancytopenia is low counts of all three blood cell lines (RBC, WBC, and platelets). It suggests bone marrow failure, as seen in aplastic anemia, MDS, or hepatic cirrhosis.'
            },
            {
                topics: ['hypersplenism'],
                answer: 'Hypersplenism is enlargement of the spleen causing increased destruction of blood cells and pancytopenia. It occurs with liver cirrhosis, infection, or infiltrative diseases.'
            },
            {
                topics: ['immature', 'shift to left', 'left shift'],
                answer: 'Left shift indicates more immature white blood cells are circulating, reflecting severe infection or leukemia. The bone marrow releases its reserves of developing neutrophils.'
            },
            {
                topics: ['rouleaux'],
                answer: 'Rouleaux is stacking of red blood cells that can be seen on blood smear and may artificially lower measured hemoglobin. It occurs with high protein or immunoglobulin levels.'
            },
            {
                topics: ['schistocyte', 'fragmented'],
                answer: 'Schistocytes are fragmented red blood cells seen in hemolytic anemia, thrombotic thrombocytopenic purpura (TTP), and microangiopathic conditions from mechanical damage.'
            },
            {
                topics: ['spherocyte', 'hereditary spherocytosis'],
                answer: 'Spherocytes are dense, small red blood cells lacking central pallor. Hereditary spherocytosis causes chronic hemolytic anemia with spherocytes visible on blood smear.'
            },
            {
                topics: ['hypochromic', 'hypochromia'],
                answer: 'Hypochromic red blood cells are pale due to low hemoglobin content, typically from iron deficiency. MCHC is low, and MCV is low (microcytic).'
            },
            {
                topics: ['polychromasia', 'polychromatic'],
                answer: 'Polychromatic red blood cells are young cells with residual RNA appearing bluish on stain. Their presence indicates bone marrow response to anemia or hemolysis.'
            },
            {
                topics: ['disseminated intravascular', 'dic'],
                answer: 'DIC (disseminated intravascular coagulation) is a critical condition where widespread clotting consumes platelets and factors, causing severe thrombocytopenia and bleeding.'
            },
            {
                topics: ['thrombotic thrombocytopenic purpura', 'ttp', 'microangiopathic'],
                answer: 'TTP is a medical emergency with thrombocytopenia, hemolytic anemia, fever, and neurologic symptoms. It requires plasma exchange to prevent organ failure and death.'
            }
        ];

        function addMessage(message, isUser = false) {
            const messageDiv = document.createElement('div');
            messageDiv.className = `chat-message ${isUser ? 'user' : 'bot'}`;

            const textDiv = document.createElement('div');
            textDiv.className = 'message-text';
            textDiv.textContent = message;
            messageDiv.appendChild(textDiv);

            const timeSpan = document.createElement('span');
            timeSpan.className = 'message-time';
            timeSpan.textContent = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
            messageDiv.appendChild(timeSpan);

            chatMessages.appendChild(messageDiv);
            chatMessages.scrollTop = chatMessages.scrollHeight;
        }

        function findBestAnswer(question) {
            const text = question.toLowerCase();
            let bestMatch = null;
            let bestScore = 0;

            knowledgeBase.forEach(item => {
                let score = 0;
                item.topics.forEach(topic => {
                    if (text.includes(topic)) score += 1;
                });
                if (score > bestScore) {
                    bestScore = score;
                    bestMatch = item;
                }
            });

            if (bestMatch && bestScore > 0) {
                return bestMatch.answer;
            }

            return 'I answer only from MedTalk website content. Try asking about hemoglobin, WBC, RBC, hematocrit, platelets, anemia, infection, dehydration, iron deficiency, or treatment options.';
        }

        function sendMessage() {
            const message = chatInput.value.trim();
            if (message === '') return;

            addMessage(message, true);
            chatInput.value = '';
            chatInput.disabled = true;
            sendButton.disabled = true;
            if (typingIndicator) {
                typingIndicator.classList.add('active');
            }

            setTimeout(() => {
                const response = findBestAnswer(message);
                if (typingIndicator) {
                    typingIndicator.classList.remove('active');
                }
                addMessage(response, false);
                chatInput.disabled = false;
                sendButton.disabled = false;
                chatInput.focus();
            }, 600);
        }

        sendButton.addEventListener('click', sendMessage);
        chatInput.addEventListener('keypress', function(e) {
            if (e.key === 'Enter' && !e.shiftKey) {
                e.preventDefault();
                sendMessage();
            }
        });

        setTimeout(() => {
            addMessage('Hello! I answer only from MedTalk website content. Ask me about CBC tests, ranges, or treatments.');
        }, 500);

        const revealTargets = document.querySelectorAll('section, .card, .treatment-item, .table-responsive, .info-box, #chatbot');
        revealTargets.forEach(el => el.classList.add('reveal'));

        if ('IntersectionObserver' in window) {
            const revealObserver = new IntersectionObserver((entries, observer) => {
                entries.forEach(entry => {
                    if (entry.isIntersecting) {
                        entry.target.classList.add('visible');
                        observer.unobserve(entry.target);
                    }
                });
            }, { threshold: 0.2 });

            revealTargets.forEach(el => revealObserver.observe(el));
        } else {
            revealTargets.forEach(el => el.classList.add('visible'));
        }
    }
});

// Smooth scrolling for anchor links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// Add skip link for accessibility
const skipLink = document.createElement('a');
skipLink.href = '#main';
skipLink.className = 'skip-link';
skipLink.textContent = 'Skip to main content';
document.body.insertBefore(skipLink, document.body.firstChild);

// Card flip functionality for touch devices
if ('ontouchstart' in window) {
    document.querySelectorAll('.card').forEach(card => {
        card.addEventListener('touchstart', function() {
            this.classList.toggle('flipped');
        });
    });
}

// Lazy loading for images
if ('IntersectionObserver' in window) {
    const imageObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                img.src = img.dataset.src;
                img.classList.remove('lazy');
                imageObserver.unobserve(img);
            }
        });
    });

    document.querySelectorAll('img[data-src]').forEach(img => {
        imageObserver.observe(img);
    });
}