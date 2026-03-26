export const getVNProvicesData = async () => {
    const response = await fetch('https://provinces.open-api.vn/api/v1/p/');
    const p = await response.json();
    return p.map(e => ({
        code: e.code, 
        name: e.name,
    }));
}

export const getVNWardsData = async (wCode: number) => {
    const response = await fetch(`https://provinces.open-api.vn/api/v1/p/${wCode}?depth=2`);
    const w = await response.json();
    return w.districts.map(e => ({
        code: e.code, 
        name: e.name,
    }));
}