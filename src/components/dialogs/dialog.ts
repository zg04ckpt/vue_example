import { markRaw, ref } from 'vue';
import type { Component } from 'vue';
import DialogAddEducation from './DialogAddEducation.vue';
import DialogCandidate from './DialogCandidate.vue';
import DialogConfirm, { type DialogConfirmShowProps } from './DialogConfirm.vue';
import { Candidate } from '@/types/candidate';

export type DynamicDialogItem = {
	id: number;
	component: Component;
	props: Record<string, any>;
};

export interface DialogAddEducationShowProps {
	eduType: 'level' | 'address' | 'major';
	onClose?: () => void;
}

export interface DialogCandidateShowProps {
	mode: 'update'|'create',
    updateCandidate?: Candidate
	onClose?: () => void;
}

export const dialogStack = ref<DynamicDialogItem[]>([]);

let nextDialogId = 1;

export const closeDialog = (id: number) => {
	dialogStack.value = dialogStack.value.filter((item) => item.id !== id);
};

export const closeAllDialogs = () => {
	dialogStack.value = [];
};

export const showDialog = (component: Component, props: Record<string, any> = {}) => {
	const id = nextDialogId++;
	const originOnClose = typeof props.onClose === 'function' ? props.onClose : null;

	const wrappedProps: Record<string, any> = {
		...props,
        // Tự động xử lý sự kiện close
		onClose: () => {
			closeDialog(id);
			originOnClose?.();
		},
	};

	dialogStack.value.push({
		id,
		component: markRaw(component),
		props: wrappedProps,
	});

	return id;
};

export const showCandidateDialog = (props: DialogCandidateShowProps) => {
	return showDialog(DialogCandidate, props);
};

export const showAddEducationDialog = (props: DialogAddEducationShowProps) => {
	return showDialog(DialogAddEducation, props);
};

export const showConfirmDialog = (props: DialogConfirmShowProps) => {
	return showDialog(DialogConfirm, props);
};

