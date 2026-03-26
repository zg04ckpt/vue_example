<template>
    <DialogCustom
        :title="props.mode == 'create'? 'Thêm ứng viên':'Cập nhật ứng viên'"
        :actions="[
            { type: 'text', label: 'Hủy', action: handleClose },
            { type: 'primary', label: 'Lưu', action: handleSave },
        ]"
        @close="handleClose"
        @drop="handleDroppedFile"
    >
        <div class="dialog__content">

            <!-- Import CV area -->
            <div class="dialog__content__importcv__box" @click="() => {
                if (!formData.cvUrl) inputCVRef.click();
            }">

                <!-- For not upload yet -->
                <template v-if="!formData.cvUrl">
                    <div class="dialog__content__importcv__box-instruction">Kéo thả hoặc bấm vào đây để tải CV lên</div>
                    <div class="dialog__content__importcv__box-condition">
                        Chấp nhận file .doc, .docx, .pdf, .jpg, .jpeg, .png (Dung lượng &lt; hơn 15 Mb) 
                    </div>
                </template>

                <!-- For upload CV file -->
                <template v-else>
                    <div class="importcv__box__uploaded__container">
                        <div class="icon__pdf__document"></div>
                        <div class="importcv__box__uploaded__content">
                            <div class="importcv__box__uploaded__content-filename">{{ formData.cvFile.name }}</div>
                            <div class="importcv__box__uploaded__content-filesize">{{ (formData.cvFile.size / 1024 / 1024).toFixed(2) }} KB</div>
                        </div>
                        <button class="importcv__box__uploaded__changecv" @click="inputCVRef.click">Tải CV khác</button>
                    </div>
                </template>

                <input type="file" ref="inputCVRef" @change="handleUploadCVFile" accept=".docx, .pdf, .doc, .jpg, .jpeg, .png" style="display:none">
            </div>

            <div class="dialog__content__form">

                <!-- Avatar -->
                <div class="dialog__content__form__avatar" @click="() => {
                    if (!formData.avatarUrl) inputAvatarRef.click();
                }">
                    <template v-if="!formData.avatarUrl">Ảnh</template>
                    <template v-else>
                        <img :src="formData.avatarUrl"/>

                        <!-- Edit button -->
                        <div class="dialog__content__form__avatar-update" 
                            @click="inputAvatarRef.click()">
                            <div class="icon__edit"></div>
                        </div>

                    </template>
                    <input type="file" ref="inputAvatarRef" @change="handleUploadAvatarFile" accept="image/*" style="display:none">
                </div>

                <div class="dialog__content__form__right">

                    <!-- Fullname -->
                    <FormControl 
                        type="text"
                        label="Họ và tên" 
                        placeholder="Nhập họ và tên"
                        :ref="setControlRef('name')"
                        :value="formData.name"
                        :required="true"
                        :validate="name => {
                            if (!name) return 'Tên không được bỏ trống';
                            if (name.length < 5) return 'Tên phải dài >= 5 kí tự';
                            return null;
                        }"
                        :text-config="{
                            selectTextProp: name => name
                        }"
                        @change="value => formData.name = value"/>

                    <!-- DOB & Gender-->
                    <FormControlGroup>
                        
                        <!-- DOB -->
                        <FormControl 
                            type="date"
                            label="Ngày sinh" 
                            placeholder="Chọn ngày sinh"
                            :ref="setControlRef('dob')"
                            :value="formData.dob"
                            :validate="dob => {
                                if (!dob) return 'Ngày sinh không được bỏ trống';
                                if (dob > new Date()) return 'Ngày sinh không được phép sau ngày hiện tại'
                                return null;
                            }"
                            :date-config="{
                                selectDateProp: dob => dob,
                            }"
                            @change="value => formData.dob = value"/>

                        <!-- Gender -->
                        <FormControl 
                            type="select"
                            label="Giới tính" 
                            placeholder="Chọn giới tính"
                            :ref="setControlRef('gender')"
                            :value="formData.gender"
                            :select-config="{
                                dropDirection: 'bottom',
                                selectTextProp: gender => gender,
                                options: [
                                    'Nam',
                                    'Nữ',
                                    'Khác'
                                ]
                            }"
                            :validate="gender => {
                                if (!gender) return 'Giới tính không được bỏ trống';
                                return null;
                            }"
                            @change="value => formData.gender = value"
                        >
                            <template #dropdownItemTemplate="{ item }">
                                {{ item }}
                            </template>
                        </FormControl>

                    </FormControlGroup>

                    <!-- Area -->
                    <FormControl 
                        type="select"
                        label="Khu vực" 
                        placeholder="Chọn khu vực"
                        :ref="setControlRef('area')"
                        :value="formData.area"
                        :select-config="{
                            dropDirection: 'bottom',
                            selectTextProp: area => area,
                            options: [
                                'Việt Nam',
                                'Miền Bắc',
                                'Miền Nam'
                            ]
                        }"
                        @change="value => formData.area = value"
                    >
                        <template #dropdownItemTemplate="{ item }">
                            {{ item }}
                        </template>
                    </FormControl>

                    <!-- Phone & Email -->
                    <FormControlGroup>

                        <!-- Phone -->
                        <FormControl 
                            type="text"
                            label="Số điện thoại" 
                            placeholder="Nhập số điện thoại"
                            :ref="setControlRef('phone')"
                            :value="formData.phone"
                            :validate="phone => {
                                if (!phone) return 'Số điện thoại không được bỏ trống';
                                const normalizedPhone = String(phone).replace(/[\s().-]/g, '');
                                if (!/^(\+84|84|0)\d{8,10}$/.test(normalizedPhone)) {
                                    return 'Số điện thoại không đúng định dạng';
                                }
                                return null;
                            }"
                            :text-config="{
                                selectTextProp: phone => phone
                            }"
                            @change="value => formData.phone = value"/>

                        <!-- Email -->
                        <FormControl 
                            type="text"
                            label="Email" 
                            placeholder="Nhập email"
                            :ref="setControlRef('email')"
                            :value="formData.email"
                            :validate="email => {
                                if (!email) return 'Email không được bỏ trống';
                                if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(String(email).trim())) {
                                    return 'Email không đúng định dạng';
                                }
                                return null;
                            }"
                            :text-config="{
                                selectTextProp: email => email
                            }"
                            @change="value => formData.email = value"/>

                    </FormControlGroup>

                    <!-- Country -->
                    <FormControl 
                        type="select"
                        label="Quốc gia" 
                        placeholder="Chọn quốc gia"
                        :ref="setControlRef('country')"
                        :value="formData.country"
                        :select-config="{
                            selectTextProp: country => country,
                            dropDirection: 'bottom',
                            options: [
                                'Việt Nam',
                                'Trung Quốc'
                            ],
                        }"
                        @change="handleCountryChange"
                    >
                        <template #dropdownItemTemplate="{ item }">
                            {{ item }}
                        </template>
                    </FormControl>

                    <!-- Province -->
                    <FormControl 
                        type="select"
                        label="Tỉnh/Thành phố" 
                        placeholder="Chọn tỉnh/thành phố"
                        :ref="setControlRef('province')"
                        :value="formData.province"
                        :disabled="!formData.country"
                        :select-config="{
                            selectTextProp: province => province?.name,
                            dropDirection: 'bottom',
                            options: provinces,
                        }"
                        @change="handleProvinceChange"
                    >
                        <template #dropdownItemTemplate="{ item }">
                            {{ item.name }}
                        </template>
                    </FormControl>

                    <!-- Ward -->
                    <FormControl 
                        type="select"
                        label="Phường/Xã" 
                        placeholder="Chọn phường/Xã"
                        :ref="setControlRef('ward')"
                        :value="formData.ward"
                        :disabled="!formData.province"
                        :select-config="{
                            selectTextProp: ward => ward?.name,
                            dropDirection: 'bottom',
                            options: wards,
                        }"
                        @change="value => formData.ward = value"
                    >
                        <template #dropdownItemTemplate="{ item }">
                            {{ item.name }}
                        </template>
                    </FormControl>

                    <!-- Address -->
                    <FormControl 
                        type="text"
                        label="Địa chỉ" 
                        placeholder="Nhập địa chỉ"
                        :ref="setControlRef('address')"
                        :value="formData.address"
                        :text-config="{
                            selectTextProp: address => address
                        }"
                        @change="value => formData.address = value"/>

                    <!-- Education -->
                    <div class="dialog__content__form__education">
                        <div class="form__label">HỌC VẤN</div>
                        <div class="form__education__list">

                            <template v-for="(edu, index) in formData.educations">
                                <div class="form__education__list__group">
                                    <div class="form__education__list__group-item">

                                        <!-- Level -->
                                        <div class="form__education__list__item level">
                                            <div class="form__education__criteria">
                                                <div class="icon__dot__single"></div>
                                                Trình độ đào tạo
                                            </div>
                                            <FormControl
                                                type="select"
                                                placeholder="Chọn trình độ đào tạo"
                                                :value="edu.level"
                                                :select-config="{
                                                    selectTextProp: level => level,
                                                    dropDirection: 'bottom',
                                                    options: eduLevels,
                                                }"
                                                @change="value => edu.level = value"
                                            >
                                                <template #after>
                                                    <div class="icon__wrapper" @click="() => showAddEducationDialog({ eduType: 'level', onClose: handleLoadData })">
                                                        <div class="icon__plus"></div>
                                                    </div>
                                                </template>

                                                <template #dropdownItemTemplate="{ item }">
                                                    {{ item }}
                                                </template>
                                            </FormControl>
                                        </div>

                                        <!-- Address -->
                                        <div class="form__education__list__item location">
                                            <div class="form__education__criteria">
                                                <div class="icon__dot__single"></div>
                                                Nơi đào tạo
                                            </div>

                                            <FormControl
                                                type="select"
                                                placeholder="Chọn nơi đào tạo"
                                                :value="edu.address"
                                                :select-config="{
                                                    selectTextProp: address => address,
                                                    dropDirection: 'bottom',
                                                    options: eduAddresses,
                                                }"
                                                @change="value => edu.address = value"
                                            >
                                                <template #after>
                                                    <div class="icon__wrapper" @click="() => showAddEducationDialog({ eduType: 'address', onClose: handleLoadData  })">
                                                        <div class="icon__plus"></div>
                                                    </div>
                                                </template>

                                                <template #dropdownItemTemplate="{ item }">
                                                    {{ item }}
                                                </template>
                                            </FormControl>
                                        </div>

                                        <!-- Major -->
                                        <div class="form__education__list__item major">
                                            <div class="form__education__criteria">
                                                <div class="icon__dot__single"></div>
                                                Chuyên ngành
                                            </div>

                                            <FormControl
                                                type="select"
                                                placeholder="Chọn chuyên ngành"
                                                :value="edu.major"
                                                :select-config="{
                                                    selectTextProp: major => major,
                                                    dropDirection: 'bottom',
                                                    options: eduMajors,
                                                }"
                                                @change="value => edu.major = value"
                                            >
                                                <template #after>
                                                    <div class="icon__wrapper" @click="() => showAddEducationDialog({ eduType: 'major', onClose: handleLoadData })">
                                                        <div class="icon__plus"></div>
                                                    </div>
                                                </template>

                                                <template #dropdownItemTemplate="{ item }">
                                                    {{ item }}
                                                </template>
                                            </FormControl>
                                        </div>
                                    </div>

                                    <!-- Close button -->
                                    <div v-if="formData.educations.length > 1" 
                                        class="form__education__list__group-close"
                                        @click="formData.educations.splice(index, 1)">
                                        <div class="icon__close__outline"></div>
                                    </div>
                                </div>
                                <hr>
                            </template>

                        </div>
                        <Button type="text" size="large" icon="icon__plus" content="Thêm học vấn" 
                            :width-px="150" color="#2680eb" @click="formData.educations.push({ level: '', address: '', major: '' });"></Button>
                    </div>
                    
                    <!-- Apply date + Candidate source -->
                    <FormControlGroup>

                        <!-- Apply date -->
                        <FormControl
                            type="date"
                            label="Ngày ứng tuyển"
                            placeholder="Chọn ngày ứng tuyển"
                            :ref="setControlRef('applyDate')"
                            :value="formData.applyDate"
                            :required="true"
                            :validate="applyDate => {
                                if (!applyDate) return 'Ngày ứng tuyển không được bỏ trống';
                                if (applyDate > new Date()) return 'Ngày ứng tuyển không được phép sau ngày hiện tại'
                                return null;
                            }"
                            :date-config="{
                                selectDateProp: date => date
                            }"
                            @change="value => formData.applyDate = value"
                        />

                        <!-- Candidate source -->
                        <FormControl 
                            type="select"
                            label="Nguồn ứng viên"
                            placeholder="Chọn nguồn ứng viên"
                            :value="formData.candidateSource"
                            :select-config="{
                                options: [
                                    'A',
                                    'B'
                                ],
                                selectTextProp: can => can,
                                dropDirection: 'bottom',
                            }"
                            @change="value => formData.candidateSource = value"
                        >
                            <template #dropdownItemTemplate="{ item }">
                                {{ item }}
                            </template>
                        </FormControl>

                    </FormControlGroup>

                    <!-- Used emp + Collaborators -->
                    <FormControlGroup>

                        <!-- Used emp -->
                        <FormControl
                            type="select"
                            label="Nhân sự khai thác"
                            placeholder="Chọn nhân sự khai thác"
                            :value="formData.empUsed"
                            :select-config="{
                                options: employees,
                                selectTextProp: e => e?.name,
                                dropDirection: 'bottom',
                            }"
                            @change="value => formData.empUsed = value"
                        >
                            <template #dropdownItemTemplate="{ item }">
                                <ItemEmp :data="item"></ItemEmp>
                            </template>
                        </FormControl>

                        <!-- Collaborator -->
                        <FormControl
                            type="select"
                            label="Cộng tác viên"
                            placeholder="Chọn cộng tác viên"
                            :value="formData.collaborator"
                            :select-config="{
                                options: employees,
                                selectTextProp: e => e?.name,
                                dropDirection: 'bottom',
                            }"
                            @change="value => formData.collaborator = value"
                        >
                            <template #dropdownItemTemplate="{ item }">
                                <ItemEmp :data="item"></ItemEmp>
                            </template>
                        </FormControl>

                    </FormControlGroup>

                    <!-- Add ref people to cadidate pool -->
                    <div class="form__wrapper__add__ref-people">
                        <input type="checkbox" @click="handleShowRefPeople">
                        Thêm nhanh người tham chiếu vào kho ứng viên
                    </div>

                    <!-- Ref people area -->
                    <template v-if="formData.refPeople">
                        <!-- Name -->
                        <FormControl
                            type="text"
                            label="Họ và tên"
                            placeholder="Nhập họ và tên"
                            :value="formData.refPeople.name"
                            :required="true"
                            :text-config="{
                                selectTextProp: name => name
                            }"
                            :ref="setControlRef('refpeople_name')"
                            :validate="name => {
                                if (!name) return 'Tên không được bỏ trống';
                                if (name.length < 5) return 'Tên phải dài >= 5 kí tự';
                                return null;
                            }"
                            @change="value => formData.refPeople.name = value"
                        >
                        </FormControl>

                        <!-- Phone + Email -->
                        <FormControlGroup>

                            <!-- Phone -->
                            <FormControl
                                type="text"
                                label="Số điện thoại"
                                placeholder="Nhập số điện thoại"
                                :value="formData.refPeople.phone"
                                :text-config="{
                                    selectTextProp: phone => phone
                                }"
                                @change="value => formData.refPeople.phone = value"
                            />

                            <!-- Email -->
                            <FormControl
                                type="text"
                                label="Email"
                                placeholder="Nhập email"
                                :value="formData.refPeople.email"
                                :text-config="{
                                    selectTextProp: email => email
                                }"
                                @change="value => formData.refPeople.email = value"
                            />

                        </FormControlGroup>

                        <!-- Work Position + Company Name -->
                        <FormControlGroup>

                            <!-- Work Position -->
                            <FormControl
                                type="text"
                                label="Vị trí công việc"
                                placeholder="Nhập vị trí công việc"
                                :required="true"
                                :value="formData.refPeople.workpos"
                                :text-config="{
                                    selectTextProp: workpos => workpos
                                }"
                                :ref="setControlRef('refpeople_work_post')"
                                :validate="name => {
                                    if (!name) return 'Vị trí làm việc không được bỏ trống';
                                    return null;
                                }"
                                @change="value => formData.refPeople.workpos = value"
                            />

                            <!-- Company Name -->
                            <FormControl
                                type="text"
                                label="Tên công ty"
                                placeholder="Nhập tên công ty"
                                :required="true"
                                :value="formData.refPeople.company"
                                :text-config="{
                                    selectTextProp: company => company
                                }"
                                :ref="setControlRef('refpeople_company')"
                                :validate="name => {
                                    if (!name) return 'Tên công ty không được bỏ trống';
                                    return null;
                                }"
                                @change="value => formData.refPeople.company = value"
                            />

                        </FormControlGroup>
                    </template>

                    <!-- Add referrer -->                    
                    <div class="dialog__content__form__referrer">
                        <!-- Add button -->
                        <Button v-if="!formData.referrer" type="text" size="large" icon="icon__plus" content="Thêm người giới thiệu" 
                            :width-px="200" color="#2680eb" @click="showPickReferrer = true"></Button>
                        
                        <!-- Select -->
                        <Dropdown
                            drop-direction="bottom"
                            :options="employees"
                            :value="formData.referrer"
                            :show="showPickReferrer"
                            @selected="e => {
                                showPickReferrer = false;
                                formData.referrer = e;
                            }"
                        >
                            <template #dropdownItemTemplate="{ item }">
                                <ItemEmp :data="item"></ItemEmp>
                            </template>
                        </Dropdown>

                        <!-- Info -->
                        <template v-if="formData.referrer">
                            <div class="form__label">Người giới thiệu</div>
                            <div class="dialog__content__form__referrer-container" title="lqtuan.dev@gmail.com - Công ty Thí điểm AgentWork">
                                <ItemEmp :data="formData.referrer" style="flex: 1;"></ItemEmp>
                                <div class="icon__close__outline" @click="formData.referrer = null"></div>
                            </div>
                        </template>
                    </div>

                    <!-- Recent work location -->
                    <FormControl 
                        type="text"
                        label="Nơi làm việc gần đây" 
                        placeholder="Nhập nơi làm việc gần đây"
                        :value="formData.recentWorkLocation"
                        :text-config="{
                            selectTextProp: location => location
                        }"
                        @change="value => formData.recentWorkLocation = value"
                    />

                    <hr/>

                    <!-- Add work exp button -->
                    <Button type="text" size="large" icon="icon__plus" 
                        content="Thêm kinh nghiệm làm việc" 
                        :width-px="240" color="#2680eb" @click="formData.experiences.push({ address: '', from: null, to: null, position: '', description: '' })"></Button>
                    
                    <!-- Work exp list -->
                    <template v-for="(exp, index) in formData.experiences">

                        <!-- Work address -->
                        <FormControlGroup>
                            <FormControl 
                                type="text"
                                label="Nơi làm việc" 
                                placeholder="Nhập nơi làm việc"
                                :value="exp.address"
                                :text-config="{
                                    selectTextProp: name => name
                                }"
                                @change="value => exp.address = value"
                                style="flex: 1;"
                            />
                            <div v-if="formData.experiences.length > 1" 
                                class="icon__close__outline"
                                @click="formData.experiences.splice(index, 1)"></div>
                        </FormControlGroup>

                        <!-- Start date + end date -->
                        <FormControlGroup>

                            <!-- Start -->
                            <FormControl
                                type="date"
                                label="Thời gian"
                                placeholder="Chọn ngày bắt đầu"
                                :value="exp.from"
                                :date-config="{
                                    selectDateProp: from => from,
                                }"
                                @change="value => exp.from = value"
                            />

                            <!-- End -->
                            <FormControl
                                type="date"
                                label=" "
                                placeholder="Chọn ngày kết thúc"
                                :value="exp.to"
                                :date-config="{
                                    selectDateProp: to => to,
                                }"
                                @change="value => exp.to = value"
                            />

                        </FormControlGroup>

                        <!-- Work location -->
                        <FormControl 
                            type="text"
                            label="Vị trí công việc" 
                            placeholder="Nhập vị trí công việc"
                            :value="exp.position"
                            :text-config="{
                                selectTextProp: position => position
                            }"
                            @change="value => exp.position = value"
                        />

                        <!-- Work description -->
                        <FormControl 
                            type="text"
                            label="Mô tả công việc" 
                            placeholder="Nhập mô tả công việc"
                            :value="exp.description"
                            :text-config="{
                                selectTextProp: description => description,
                                multiline: true,
                                maxLine: 4
                            }"
                            @change="value => exp.description = value"
                        />

                        <hr>
                    </template>

                </div>
            </div>
        </div>
    </DialogCustom>
</template>

<script setup lang="ts">
import { nextTick, onMounted, reactive, ref, watch, } from 'vue';
import DialogCustom from './DialogCustom.vue';
import FormControl from '../FormControl.vue';
import FormControlGroup from '../FormControlGroup.vue';
import Button from '../Button.vue';
import ItemEmp from '../ItemEmp.vue';
import Dropdown from '../Dropdown.vue';
import { getVNProvicesData, getVNWardsData } from '@/utils/external-api';
import { getAllCandidates, getAllEducationAddresses, getAllEducationLevels, getAllEducationMajors, getAllEmployees, saveCandidates } from '@/utils/data';
import { DialogCandidateShowProps, showAddEducationDialog } from './dialog';
import { showErrorToast, showSuccessToast } from '../toast/toast';
import { Candidate } from '@/types/candidate';

const props = defineProps<DialogCandidateShowProps>();

const emit = defineEmits(['close']);
const eduLevels = ref([]);
const eduAddresses = ref([]);
const eduMajors = ref([]);
const formData = reactive(props.updateCandidate ?? {
    id: crypto.randomUUID(),
    cvUrl: '',
    cvFile: null,
    avatarUrl: '',
    avatarFile: null,
    name: '',
    dob: null,
    gender: '',
    area: '',
    phone: '',
    email: '',
    country: '',
    province: null,
    ward: null,
    address: '',
    educations: [
        { level: '', address: '', major: '' },
    ],
    applyDate: null,
    candidateSource: '',
    empUsed: null,
    collaborator: null,
    refPeople: null,
    referrer: null,
    recentWorkLocation: '',
    experiences: [
        { address: '', from: null, to: null, position: '', description: '' }
    ]
});
const controlRefs = ref<Record<string, any>>({});
const inputAvatarRef = ref();
const inputCVRef = ref();
const setControlRef = (key: string) => (el: any) => {
    if (el && 'validate' in el) {
        controlRefs.value[key] = el;
        return;
    }
    controlRefs.value[key] = null;
};
const showPickReferrer = ref(false);
const provinces = ref([]);
const wards = ref([]);
const employees = ref([]);
const ALLOWED_CV_EXTENSIONS = ['doc', 'docx', 'pdf', 'jpg', 'jpeg', 'png'];
const MAX_CV_FILE_SIZE_MB = 15;

const validateCVFile = (file: File) => {
    const extension = file.name.split('.').pop()?.toLowerCase();
    if (!extension || !ALLOWED_CV_EXTENSIONS.includes(extension)) {
        return 'Định dạng file không hợp lệ. Chỉ chấp nhận .doc, .docx, .pdf, .jpg, .jpeg, .png';
    }

    const maxBytes = MAX_CV_FILE_SIZE_MB * 1024 * 1024;
    if (file.size > maxBytes) {
        return `Dung lượng file phải nhỏ hơn ${MAX_CV_FILE_SIZE_MB}MB`;
    }

    return null;
};

const updateCVFile = (file: File) => {
    const validateError = validateCVFile(file);
    if (validateError) {
        showErrorToast(validateError);
        return;
    }

    formData.cvUrl = URL.createObjectURL(file);
    formData.cvFile = file;
};

// handle update address
watch(() => [formData.country, formData.province, formData.ward], () => {
    formData.address = `${formData.ward?.name ?? ''}, ${formData.province?.name ?? ''}, ${formData.country}`;
});

const handleProvinceChange = async (value: any) => {
    formData.province = value;
    formData.ward = null;
    wards.value = await getVNWardsData(value.code);
}

const handleCountryChange = async (value: any) => {
    formData.country = value;
    formData.province = null;
    formData.ward = null;
    provinces.value = await getVNProvicesData();
}

const handleUploadAvatarFile = () => {
    const file = inputAvatarRef.value.files[0];
    if (!file) return;
    formData.avatarUrl = URL.createObjectURL(file);
    formData.avatarFile = file;
}

const handleUploadCVFile = () => {
    const file = inputCVRef.value.files[0];
    if (!file) return;
    updateCVFile(file);
}

const handleSave = () => {
    let firstErrorField: any = null;

    Object.values(controlRefs.value).forEach((control) => {
        if (!control?.validate() && !firstErrorField) {
            firstErrorField = control;
        }
    });

    if (firstErrorField) {
        const fieldElement = firstErrorField?.$el as HTMLElement | undefined;
        fieldElement?.scrollIntoView({ behavior: 'smooth', block: 'center' });
        const focusTarget = fieldElement?.querySelector('input, textarea, [tabindex]') as HTMLElement | null;
        focusTarget?.focus();

        showErrorToast("Vui lòng sửa lại các trường không hợp lệ!");
        return;
    }

    // Cập nhật
    const candidates = getAllCandidates();
    if (props.mode == 'update') {
        const index = candidates.findIndex(c => c.id == formData.id);
        candidates[index] = formData;
        saveCandidates(candidates);
        showSuccessToast("Cập nhật ứng viên thành công!");
        emit('close');
        return;
    }

    // Lưu
    if (props.mode == 'create') {
        candidates.unshift(formData);
        saveCandidates(candidates);
        emit('close');
        showSuccessToast("Thêm ứng viên thành công!");
        return;
    }

};

const handleClose = () => {
    emit('close');
};

const handleShowRefPeople = (e: Event) => {
    const checked = (e.target as HTMLInputElement).checked;
    if (checked) {
        formData.refPeople = {
            name: '',
            phone: '',
            email: '',
            workpos: '',
            company: ''
        }
    } else {
        formData.refPeople = null;
    }
}

const handleLoadData = () => {
    employees.value = getAllEmployees();
    eduLevels.value = getAllEducationLevels();
    eduAddresses.value = getAllEducationAddresses();
    eduMajors.value = getAllEducationMajors();
}

const handleDroppedFile = (e: any) => {
    const file = e.dataTransfer?.files?.[0];
    if (!file) return;
    updateCVFile(file);
}

onMounted(async () => {
    handleLoadData();
    await nextTick();
    Object.values(controlRefs.value)[0]?.focus();
});

</script>

<style scoped>

.dialog__content {
    padding: 24px;
    display: flex;
    flex-direction: column;
    box-sizing: border-box;
}

.dialog__content__importcv__box {
    border: 1px dashed var(--color-border-default);
    text-align: center;
    font-size: 13px !important;
    display: flex;
    flex-direction: column;
    height: 100px;
    align-items: center;
    border-radius: 3px;
    justify-content: center;
    flex-shrink: 0;
    cursor: pointer;
}

.dialog__content__importcv__box-instruction {
    color: var(--color-text-highlight);
    margin-bottom: 10px;
}

.dialog__content__importcv__box-condition {
    color: var(--color-text-gray);
}

.dialog__content__form {
    margin-top: 12px;
    padding-top: 15px;
    display: flex;
    flex-direction: row;
    gap: 8px;
    box-sizing: border-box;
    width: 100%;
}

.dialog__content__form__avatar {
    border: 1px dashed var(--color-border-default);
    border-radius: 50%;
    width: 63px;
    height: 63px;
    box-sizing: border-box;
    font-size: 13px;
    align-content: center;
    text-align: center;
    color: var(--color-text-opacity);
    flex-shrink: 0;
    position: relative;
    cursor: pointer;
}

.dialog__content__form__right {
    display: flex;
    flex-direction: column;
    gap: 12px;
    width: 100%;
    flex: 1;
    box-sizing: border-box;
    flex-shrink: 0;
}

.form__label {
    font-size: 14px;
    color: var(--color-text-secondary);
    height: 25px !important;
    line-height: 25px !important;
    font-weight: 500;
}

.form__label.required::after {
    content: "*";
    margin-left: 8px;
    color: var(--color-badge-alert);
}

.form__control {
    height: 34px !important;
    border: 1px solid var(--color-border-form-control);
    border-radius: 3px;
    box-sizing: border-box;
}

.form__control:not(.invalid):hover {
    border: 1px solid var(--color-border-highlight);
}

.form__control:not(.invalid):focus-within {
    border: 1px solid var(--color-border-highlight);
}

.form__control.invalid {
    border: 1px solid red;
}

.form__control.input-select {
    display: flex;
    flex-direction: row;
    align-items: center;
}

.form__control.input-select .icon__arrow__down {
    margin: 0 8px;
}

.form__control input, .form__control textarea {
    padding: 2px 16px;
    text-align: left;
    box-sizing: border-box;
    outline: none;
    line-height: 32px !important;
    font-size: 14px !important;
    color: black;
    border: none;
    background-color: transparent;
    width: 100%;
    height: 100%;
}

.form__control textarea {
    padding: 8px 16px;
    resize: none;
    line-height: 1.5 !important;
}

.form__control__textarea {
    height: auto !important;
}


.form__control input::placeholder {
    color: var(--color-text-opacity);
}

.form__control select {
    width: 100%;
    height: 100%;
    outline: none;
    border: none;
    background-color: transparent;
    color: var(--color-text-opacity);
    padding: 0px 16px;
    line-height: 32px !important;
    font-size: 14px !important;
    text-align: left;
    color: black;
}

.form__control.disabled {
    background-color: var(--color-bg-formcontrol-disabled);
}

.form__group {
    width: 100%;
    box-sizing: border-box;
    display: flex;
    flex-direction: row;
    gap: 12px;
}

.dialog__content__form__fullname {
    width: 100%;
    box-sizing: border-box;
}

.dialog__content__form__dob {
    width: 100%;
    box-sizing: border-box;
    display: flex;
    flex-direction: column;
    flex: 1;
}

.form__label__group {
    display: flex;
    flex-direction: row;
    justify-content: space-between;
}

.form__label__group select {
    border: none;
    color: var(--color-text-opacity);
    outline: 0;
    border: none;
}

.dialog__content__form__dob .form__control {
    display: flex;
    flex-direction: row;
    align-items: center;
    padding-right: 8px;
}

.dialog__content__form__dob .icon__calendar {
    background-color: black;
}

.dialog__content__form__dob input {
    margin-right: 8px;
    border-right: 1px solid var(--color-border-form-control);
}

.dialog__content__form__gender {
    flex: 1;
}

.dialog__content__form__area {
    width: 100%;
    box-sizing: border-box;
}

.dialog__content__form__area .form__control {
    display: flex;
    flex-direction: row;
    box-sizing: border-box;
}

.dialog__content__form__area .button__icon {
    height: 100%;
    width: 34px;
    background-color: var(--color-bg-table-footer);
    box-sizing: border-box;
    display: flex;
    justify-content: center;
    align-items: center;
    border-left: 1px solid var(--color-border-form-control);
}

.dialog__content__form__education {
    display: flex;
    flex-direction: column;
}


.dialog__content__form__education .form__education__list {
    display: flex;
    flex-direction: column;
}

.dialog__content__form__education .form__education__list__item {
    display: flex;
    flex-direction: row;
    align-items: center;
    height: 52px;
}

.dialog__content__form__education .form__education__criteria {
    font-size: 14px;
    height: 25px !important;
    line-height: 25px !important;
    font-weight: 500;
    margin-right: 16px;
    width: 136px;
    display: flex;
    align-items: center;
    flex-shrink: 0;
}

.dialog__content__form__education .form__control {
    display: flex;
    flex-direction: row;
    align-items: center;
    flex: 1;
}

.dialog__content__form__education .icon__plus {
    background-color: var(--color-button-primary);
}

.dialog__content__form__education .icon__wrapper {
    border-right: 1px solid var(--color-border-form-control);
    height: 100%;
    padding: 6px;
    aspect-ratio: 1 / 1;
    box-sizing: border-box;
    display: flex;
    align-items: center;
    justify-content: center;
    margin-left: 8px;
}

.wrapper__icon {
    border-left: 1px solid var(--color-border-form-control);
    height: 100%;
    padding: 6px;
    aspect-ratio: 1 / 1;
    box-sizing: border-box;
    display: flex;
    align-items: center;
    justify-content: center;
    margin-left: 8px;
}

.dialog__content__form__right hr {
    height: 1px;
    width: 100%;
    background-color: var(--color-border-default);
    border: 0;
    margin: 16px 0;
}

.form__education__exp__list {
    display: flex;
    flex-direction: column;
    gap: 8px;
}

.form__education__add {
    color: var(--color-button-primary);
    cursor: pointer;
    font-weight: 400;
    font-size: 14px;
    display: flex;
    align-content: center;
}


.form__education__add .icon__plus {
    width: 16px;
    height: 16px;
    transform: scale(0.8);
    margin-right: 5px;
    background-color: var(--color-button-primary);
}

.dialog__content__form__apply-date {
    flex: 1;
}

.dialog__content__form__apply-date .form__control {
    display: flex;
    flex-direction: row;
    align-items: center;
    padding-right: 8px;
}

.dialog__content__form__apply-date .icon__calendar {
    background-color: black;
}

.dialog__content__form__apply-date input {
    margin-right: 8px;
    border-right: 1px solid var(--color-border-form-control);
}

.dialog__content__form__cadidate-source {
    flex: 1;
}

.dialog__content__form__used-emp {
    flex: 1;
}

.dialog__content__form__collaborators {
    flex: 1;
}

.form__wrapper__add__ref-people {
    line-height: 25px !important;
    font-weight: 500 !important;
    color: #1e2633 !important;
    text-align: left;
    font-size: 14px;
    display: flex;
    align-items: center;
}

.form__wrapper__add__ref-people input {
    width: 15px;
    height: 15px;
    margin-right: 12px;
}



.dialog__footer .dialog__footer__right__button-cancel {
    border: 0;
    height: 36px;
    padding: auto 16px;
    background-color: transparent;
    margin-right: 8px;
    min-width: 72px;
    cursor: pointer;
}

.dialog__footer .dialog__footer__right__button-cancel:hover {
    opacity: 0.8;
}

.dialog__footer .dialog__footer__right__button-save {
    border: 0;
    height: 36px;
    padding: auto 16px;
    background-color: var(--color-border-highlight);
    margin-right: 8px;
    color: white;
    min-width: 72px;
    border-radius: 4px;
    cursor: pointer;
}

.dialog__footer .dialog__footer__right__button-save:hover {
    opacity: 0.8;
}

.importcv__box__uploaded__container {
    height: 100%;
    width: 100%;
    padding: 0 22px;
    background-color: #f9f9f9;
    justify-content: flex-start;
    box-sizing: border-box;
    display: flex;
    flex-direction: row;
    align-items: center;
}

.importcv__box__uploaded__content {
    display: flex;
    flex-direction: column;
    flex: 1;
    align-items: flex-start;
    margin-left: 8px;
    justify-content: center;
    height: 100%;
}

.importcv__box__uploaded__content-filename {
    overflow: hidden;
    text-overflow: ellipsis;
    word-break: break-word;
    display: -webkit-box;
    -webkit-line-clamp: 3;    
    -webkit-box-orient: vertical;
    overflow: hidden;
    color: #2970f6;
    box-sizing: border-box;
    text-align: left;
    font-size: 13px !important;
}

.importcv__box__uploaded__content-filesize {
    color: #929292;
    box-sizing: border-box;
    text-align: left;
    font-size: 13px !important;
}

.importcv__box__uploaded__changecv {
    border: 1px solid #e0e0e0;
    background-color: #ffffff;
    flex-shrink: 0;
    height: 36px !important;
    font-size: 14px !important;
    padding: 7px 16px !important;
    border-radius: 4px !important;
    color: #1e2633;
    min-width: 72px;
    font-weight: 400;
    text-align: center;
    white-space: nowrap;
    box-sizing: border-box;
    cursor: pointer;
}

.importcv__box__uploaded__changecv:hover {
    box-shadow: 0px 2px 10px rgba(0, 0, 0, 0.1) !important;
    background-color: #ffffff !important;
    border-color: #2a7efc !important;
    color: #2a7efc !important;
}

.dialog__content__form__avatar-update {
    position: absolute;
    padding: 3px;
    background-color: #ffffff;
    border-radius: 3px;
    border: 1px solid #e0e0e0;
    overflow: hidden;
    top: 40px;
    cursor: pointer;
    box-sizing: border-box;
    z-index: 100;
}

.dialog__content__form__avatar img {
    width: 100%;
    height: 100%;
    object-fit: cover;
    border-radius: 50%;
}

.form__education__list__group {
    display: flex;
    flex-direction: row;
    width: 100%;
    align-items: flex-start;
}

.form__education__list__group-item {
    flex: 1;
}

.form__education__list__group-close {
    margin: 10px 0 0 10px;
    cursor: pointer;
}

.dialog__content__form__refpeople {
    display: none;
}

.dialog__content__form__referrer-container {
    display: flex;
    flex-direction: row;
    padding: 8px;
    margin-bottom: 4px;
    align-items: center;
    cursor: pointer;
}

.dialog__content__form__referrer-container:hover {
    background-color: #e5f1ff;
}

.dialog__content__form__referrer-avatar {
    display: flex;
    align-items: center;
}

.dialog__content__form__referrer-avatar img {
    width: 32px;
    height: 32px;
    min-width: 32px;
    border-radius: 50%;
    object-fit: contain;
    box-sizing: border-box;
}

.dialog__content__form__referrer-content {
    margin-left: 16px;
    box-sizing: border-box;
    font-size: 14px;
    display: flex;
    flex-direction: column;
    justify-content: center;
    color: #000000;
}

.dialog__content__form__referrer-name {
    font-weight: 500;
    overflow: hidden;
    text-overflow: ellipsis;
}

.dialog__content__form__referrer-email_pos {
    font-weight: 400;
    color: #666666 !important;
    white-space: nowrap;
    text-overflow: ellipsis;
    width: 350px;
    overflow: hidden;
    display: inline-block;
}

.form__input__group {
    display: flex;
    flex-direction: row;
    align-items: center;
    gap: 8px;
}

.form__input__group .form__control {
    flex: 1;
}

.icon__close__outline {
    cursor: pointer;
}

.dialog__content__form__referrer{
    position: relative;
}

</style>