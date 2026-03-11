document.addEventListener('DOMContentLoaded', () => {
    const contentDiv = document.getElementById('content');
    
    // Fetch the markdown template
    fetch('bio.md')
        .then(response => {
            if (!response.ok) {
                throw new Error(`Failed to load bio.md: ${response.statusText}`);
            }
            return response.text();
        })
        .then(markdownText => {
            // Configure marked logic if needed
            marked.setOptions({
                breaks: true, // translate newlines to <br>
                gfm: true     // GitHub Flavored Markdown
            });
            
            // Render to HTML
            const htmlContent = marked.parse(markdownText);
            
            // Add a small delay for smooth transition purely for aesthetic purposes
            setTimeout(() => {
                contentDiv.style.opacity = '0';
                
                setTimeout(() => {
                    contentDiv.innerHTML = htmlContent;
                    contentDiv.style.transition = 'opacity 0.6s ease';
                    contentDiv.style.opacity = '1';
                }, 300);
            }, 300);
        })
        .catch(error => {
            contentDiv.innerHTML = `
                <div style="text-align: center; color: #fca5a5;">
                    <h2>오류 발생</h2>
                    <p>약력 파일(bio.md)을 불러오지 못했습니다.</p>
                    <p>로컬 서버가 실행 중인지 확인해주세요.</p>
                    <code>${error.message}</code>
                </div>
            `;
        });
});
