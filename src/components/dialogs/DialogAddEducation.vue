<template>
    <DialogCustom
        :title="getDialogTitle()"
        :actions="[
            { type: 'text', label: 'Hủy', action: handleClose },
            { type: 'primary', label: 'Thêm', action: () => handleSave() },
        ]"
        :width-px="500"
        @close="handleClose"
    >
        <div class="dialog__content">
            <FormControl
                type="text"
                ref="controlRefs"
                :label="getLabel()"
                :required="true"
                :placeholder="getLabel()"
                :value="name"
                :text-config="{
                    selectTextProp: name => name
                }"
                :validate="name => {
                    if (!name) 
                        return 'Tên không thể bỏ trống';
                    if (existingValues.includes(name)) 
                        return `${getLabel()} đã tồn tại!`;
                    return null;
                }"
                @change="value => name = value"
            />
        </div>

    </DialogCustom>
</template>

<script lang="ts" setup>
import { onMounted, ref } from 'vue';
import FormControl from '../FormControl.vue';
import DialogCustom from './DialogCustom.vue';
import { getAllEducationAddresses, getAllEducationLevels, getAllEducationMajors, saveEducationAddresses, saveEducationLevels, saveEducationMajors } from '@/utils/data';
import { showSuccessToast } from '../toast/toast';

interface DialogAddEducationProps {
    eduType: 'level' | 'address' | 'major';
}

const name = ref('');
const props = defineProps<DialogAddEducationProps>();
const emit = defineEmits<{
    (e: 'close'): void;
}>();
const controlRefs = ref<any>();
const existingValues = ref([]);

const getDialogTitle = () => {
    if (props.eduType == 'level')
        return "Thêm trình độ đào tạo";
    if (props.eduType == 'address')
        return "Thêm nơi đào tạo";
    if (props.eduType == 'major')
        return "Thêm chuyên ngành đào tạo";
}

const getLabel = () => {
    if (props.eduType == 'level')
        return "Tên trình độ đào tạo";
    if (props.eduType == 'address')
        return "Tên nơi đào tạo";
    if (props.eduType == 'major')
        return "Tên chuyên ngành đào tạo";
}

const handleSave = () => {
    if (!controlRefs.value.validate()) {
        return;
    }

    // Save
    let message = "Thêm thành công";

    existingValues.value.push(name.value.trim());
    if (props.eduType == 'level') {
        saveEducationLevels(existingValues.value);
        message = `Đã thêm trình độ ${name.value} vào danh sách!`;
    } else if (props.eduType == 'address') {
        saveEducationAddresses(existingValues.value);
        message = `Đã thêm nơi đào tạo ${name.value} vào danh sách!`;
    } else if (props.eduType == 'major') {
        saveEducationMajors(existingValues.value);
        message = `Đã thêm chuyên ngành ${name.value} vào danh sách!`;
    }

    showSuccessToast(message);
    handleClose();
}

const handleClose = () => {
    emit('close');
};

onMounted(() => {
    if (props.eduType == 'level') {
        existingValues.value = getAllEducationLevels();
    } else if (props.eduType == 'address') {
        existingValues.value = getAllEducationAddresses();
    } else if (props.eduType == 'major') {
        existingValues.value = getAllEducationMajors();
    }
});

</script>

<style scoped>

.dialog__content {
    padding: 24px;
    display: flex;
    flex-direction: column;
    box-sizing: border-box;
}

</style>