const form = document.getElementById('registration')

form.addEventListener('submit',(e)=>{
    e.preventDefault()

    const fromData = new FormData(form)

    const data = Object.fromEntries(fromData.entries())

    alert('Form Submitted Sucessfully.')
    console.table(data)
})