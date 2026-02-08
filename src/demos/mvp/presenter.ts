export interface UserProfile {
  name: string;
  email: string;
  bio: string;
}

export interface ProfileView {
  setFields(profile: UserProfile): void;
  setEditable(editable: boolean): void;
  showError(field: string, message: string): void;
  clearErrors(): void;
  showSuccess(message: string): void;
}

export class ProfilePresenter {
  private model: UserProfile;
  private view: ProfileView | null = null;
  private editing = false;

  constructor(initialData: UserProfile) {
    this.model = { ...initialData };
  }

  attachView(view: ProfileView) {
    this.view = view;
    this.view.setFields(this.model);
    this.view.setEditable(false);
  }

  enableEditing() {
    this.editing = true;
    this.view?.setEditable(true);
    return "Presenter enabled editing mode";
  }

  cancelEditing() {
    this.editing = false;
    this.view?.setFields(this.model);
    this.view?.setEditable(false);
    this.view?.clearErrors();
    return "Presenter cancelled editing, restored original data";
  }

  validate(profile: UserProfile): { valid: boolean; errors: Record<string, string> } {
    const errors: Record<string, string> = {};
    if (!profile.name.trim()) errors.name = "Name cannot be empty";
    if (!profile.email.trim()) errors.email = "Email cannot be empty";
    if (profile.email && !profile.email.includes("@")) errors.email = "Invalid email format";
    if (profile.bio.length > 200) errors.bio = "Bio must be under 200 characters";
    return { valid: Object.keys(errors).length === 0, errors };
  }

  save(formData: UserProfile): { success: boolean; message: string } {
    const { valid, errors } = this.validate(formData);

    if (!valid) {
      this.view?.clearErrors();
      Object.entries(errors).forEach(([field, msg]) => {
        this.view?.showError(field, msg);
      });
      return { success: false, message: `Validation failed: ${Object.values(errors).join(", ")}` };
    }

    this.model = { ...formData };
    this.editing = false;
    this.view?.setFields(this.model);
    this.view?.setEditable(false);
    this.view?.clearErrors();
    this.view?.showSuccess("Profile saved successfully!");
    return { success: true, message: "Profile saved successfully" };
  }

  getModel(): UserProfile {
    return { ...this.model };
  }

  isEditing(): boolean {
    return this.editing;
  }
}
