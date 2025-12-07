import * as CryptoJS from 'crypto-js';
export class EncryptionUtils {
  private static SECRET_KEY : string;
 
  public static initialize(secretKey: string) {
    this.SECRET_KEY = secretKey;
  }
  
  public static encryptText(text: string): string {
    return CryptoJS.AES.encrypt(text, this.SECRET_KEY).toString();
  }

  public static decryptText(encryptedText: string): string {
    const bytes = CryptoJS.AES.decrypt(encryptedText, this.SECRET_KEY);
    return bytes.toString(CryptoJS.enc.Utf8);
  }

  public static compareEncrypted(input: string, encrypted: string): boolean {
    const decrypted = this.decryptText(encrypted);
    return decrypted === input;
  }
}
