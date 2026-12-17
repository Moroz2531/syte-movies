const useValerasLocalStorage = () => {
    const savedValeras = localStorage.getItem('valeras')

    const saveValeras = (valeras) => {
        localStorage.setItem('valeras', JSON.stringify(valeras))
    }

    return {
        savedValeras: savedValeras ? JSON.parse(savedValeras) : null,
        saveValeras,
    }
}

export default useValerasLocalStorage
