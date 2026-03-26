export const formatGender = (value: any): string => {
    if (value === 1) return 'Nam';
    if (value === 0 || value === 2) return 'Nữ';
    return '';
};

export const formatDate = (value: any): string => {
    if (!value) return '';
    const date = new Date(value);
    if (Number.isNaN(date.getTime())) return '';

    const day = `${date.getDate()}`.padStart(2, '0');
    const month = `${date.getMonth() + 1}`.padStart(2, '0');
    const year = date.getFullYear();
    return `${day}/${month}/${year}`;
};
