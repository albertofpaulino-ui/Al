#!/usr/bin/env python3
"""
Backend API Testing for Contact Form and Social Links
Tests the /api/contact endpoint functionality and data storage
"""

import requests
import sys
import json
from datetime import datetime
import os

class BackendTester:
    def __init__(self):
        # Use the public endpoint from frontend .env
        self.base_url = "https://apple-revolut-design.preview.emergentagent.com"
        self.tests_run = 0
        self.tests_passed = 0
        self.test_results = []

    def log_test(self, test_name, success, details=None):
        """Log test results"""
        self.tests_run += 1
        if success:
            self.tests_passed += 1
            print(f"✅ {test_name} - PASSED")
        else:
            print(f"❌ {test_name} - FAILED")
            if details:
                print(f"   Details: {details}")
        
        self.test_results.append({
            "test": test_name,
            "success": success,
            "details": details
        })

    def test_root_endpoint(self):
        """Test the root API endpoint"""
        try:
            response = requests.get(f"{self.base_url}/api/", timeout=10)
            success = response.status_code == 200
            details = f"Status: {response.status_code}"
            if success:
                try:
                    data = response.json()
                    details += f", Response: {data}"
                except:
                    details += ", Response: Non-JSON"
            
            self.log_test("Root API Endpoint", success, details)
            return success
        except Exception as e:
            self.log_test("Root API Endpoint", False, str(e))
            return False

    def test_contact_form_submit_valid(self):
        """Test contact form submission with valid data"""
        test_data = {
            "first_name": "John",
            "last_name": "Doe", 
            "email": "john.doe@example.com",
            "phone": "+1234567890",
            "company": "Test Corp",
            "interest": "governance",
            "message": "Test inquiry for AI governance solutions"
        }
        
        try:
            response = requests.post(
                f"{self.base_url}/api/contact",
                json=test_data,
                headers={"Content-Type": "application/json"},
                timeout=15
            )
            
            success = response.status_code == 200
            details = f"Status: {response.status_code}"
            
            if success:
                try:
                    data = response.json()
                    # Verify required fields are returned
                    required_fields = ['id', 'first_name', 'last_name', 'email', 'company', 'interest', 'status', 'created_at']
                    for field in required_fields:
                        if field not in data:
                            success = False
                            details += f", Missing field: {field}"
                            break
                    
                    if success:
                        details += f", Contact ID: {data.get('id')}, Status: {data.get('status')}"
                except Exception as e:
                    success = False
                    details += f", JSON parse error: {str(e)}"
            else:
                try:
                    error_data = response.json()
                    details += f", Error: {error_data}"
                except:
                    details += f", Response: {response.text[:200]}"
            
            self.log_test("Contact Form Submit (Valid)", success, details)
            return success
            
        except Exception as e:
            self.log_test("Contact Form Submit (Valid)", False, str(e))
            return False

    def test_contact_form_submit_invalid_email(self):
        """Test contact form submission with invalid email"""
        test_data = {
            "first_name": "John",
            "last_name": "Doe",
            "email": "invalid-email",
            "company": "Test Corp",
            "interest": "governance"
        }
        
        try:
            response = requests.post(
                f"{self.base_url}/api/contact",
                json=test_data,
                headers={"Content-Type": "application/json"},
                timeout=10
            )
            
            # Should return 422 for validation error
            success = response.status_code == 422
            details = f"Status: {response.status_code}"
            
            if response.status_code == 422:
                try:
                    error_data = response.json()
                    details += f", Validation errors: {error_data.get('detail', 'Unknown')}"
                except:
                    pass
            
            self.log_test("Contact Form Submit (Invalid Email)", success, details)
            return success
            
        except Exception as e:
            self.log_test("Contact Form Submit (Invalid Email)", False, str(e))
            return False

    def test_contact_form_submit_missing_fields(self):
        """Test contact form submission with missing required fields"""
        test_data = {
            "first_name": "John"
            # Missing required fields: last_name, email, company, interest
        }
        
        try:
            response = requests.post(
                f"{self.base_url}/api/contact",
                json=test_data,
                headers={"Content-Type": "application/json"},
                timeout=10
            )
            
            # Should return 422 for validation error
            success = response.status_code == 422
            details = f"Status: {response.status_code}"
            
            self.log_test("Contact Form Submit (Missing Fields)", success, details)
            return success
            
        except Exception as e:
            self.log_test("Contact Form Submit (Missing Fields)", False, str(e))
            return False

    def test_get_contact_inquiries(self):
        """Test getting all contact inquiries (admin endpoint)"""
        try:
            response = requests.get(f"{self.base_url}/api/contact", timeout=10)
            success = response.status_code == 200
            details = f"Status: {response.status_code}"
            
            if success:
                try:
                    data = response.json()
                    details += f", Found {len(data)} inquiries"
                    
                    # Verify structure of inquiries if any exist
                    if len(data) > 0:
                        inquiry = data[0]
                        required_fields = ['id', 'first_name', 'last_name', 'email', 'company', 'interest']
                        for field in required_fields:
                            if field not in inquiry:
                                success = False
                                details += f", Missing field in response: {field}"
                                break
                except Exception as e:
                    success = False
                    details += f", JSON parse error: {str(e)}"
            
            self.log_test("Get Contact Inquiries", success, details)
            return success
            
        except Exception as e:
            self.log_test("Get Contact Inquiries", False, str(e))
            return False

    def run_all_tests(self):
        """Run all backend tests"""
        print("🚀 Starting Backend API Tests...")
        print(f"Testing against: {self.base_url}")
        print("=" * 60)
        
        # Test basic connectivity first
        if not self.test_root_endpoint():
            print("\n❌ Basic connectivity failed. Stopping tests.")
            return False
        
        # Run contact form tests
        self.test_contact_form_submit_valid()
        self.test_contact_form_submit_invalid_email()
        self.test_contact_form_submit_missing_fields() 
        self.test_get_contact_inquiries()
        
        # Summary
        print("\n" + "=" * 60)
        print(f"📊 Backend Tests Complete: {self.tests_passed}/{self.tests_run} passed")
        success_rate = (self.tests_passed / self.tests_run * 100) if self.tests_run > 0 else 0
        print(f"📈 Success Rate: {success_rate:.1f}%")
        
        if self.tests_passed == self.tests_run:
            print("🎉 All backend tests passed!")
        else:
            print("⚠️  Some backend tests failed - check logs above")
        
        return self.tests_passed == self.tests_run

def main():
    tester = BackendTester()
    success = tester.run_all_tests()
    return 0 if success else 1

if __name__ == "__main__":
    sys.exit(main())