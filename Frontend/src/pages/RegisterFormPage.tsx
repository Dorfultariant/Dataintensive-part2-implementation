import { useState } from "react";
import { Link } from "react-router-dom";

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";

export default function RegisterFormPage() {
  const [registerAsOrganizer, setRegisterAsOrganizer] = useState(false);

  // Birthday max today
  const today = new Date().toISOString().split("T")[0];
  const [form, setForm] = useState({
    email: "",
    fullName: "",
    phoneNumber: "",
    birthday: "",
    homeRegionId: "",
  });

  const [organizer, setOrganizer] = useState({
    organizationName: "",
    companyName: "",
    companyEmail: "",
    companyContactName: "",
    description: "",
    fkRegionId: "",
  });

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();

    const payload = {
      user: {
        email: form.email,
        fullName: form.fullName,
        phoneNumber: form.phoneNumber,
        birthday: form.birthday,
        homeRegionId: form.homeRegionId,
        role: registerAsOrganizer ? "ORGANIZER" : "ATTENDEE",
      },
      organizer: registerAsOrganizer ? organizer : null,
    };

    console.log("Register payload:", payload);

    // TODO:
    // const response = await postJSON(...)
    // storeJWTToken(...)
    // navigate("/")
  }

  return (
    <div className="min-h-screen flex flex-col bg-background">
      <header className="border-b">
        <div className="container mx-auto flex h-16 items-center justify-between px-6">
          <Link to="/" className="text-lg font-semibold hover:text-primary">
            Events
          </Link>

          <Link
            to="/login"
            className="text-sm text-muted-foreground hover:text-primary"
          >
            Login
          </Link>
        </div>
      </header>

      <main className="flex-1 p-6 flex justify-center">
        <Card className="w-full max-w-3xl">
          <CardHeader>
            <CardTitle>Complete Registration</CardTitle>
          </CardHeader>

          <CardContent>
            <form onSubmit={handleSubmit} className="space-y-8">
              {/* User Information */}
              <div className="space-y-4">
                <h2 className="font-semibold text-lg">User Information</h2>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="email">Email</Label>

                    <Input
                      id="email"
                      type="email"
                      value={form.email}
                      onChange={(e) =>
                        setForm({
                          ...form,
                          email: e.target.value,
                        })
                      }
                      required
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="fullName">Full Name</Label>

                    <Input
                      id="fullName"
                      value={form.fullName}
                      onChange={(e) =>
                        setForm({
                          ...form,
                          fullName: e.target.value,
                        })
                      }
                      required
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="phoneNumber">Phone Number</Label>

                    <Input
                      id="phoneNumber"
                      value={form.phoneNumber}
                      onChange={(e) =>
                        setForm({
                          ...form,
                          phoneNumber: e.target.value,
                        })
                      }
                      required
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="birthday">Birthday</Label>

                    <Input
                      id="birthday"
                      type="date"
                      max={today}
                      value={form.birthday}
                      onChange={(e) =>
                        setForm({ ...form, birthday: e.target.value })
                      }
                      required
                    />
                  </div>

                  {/* Left here incase the user can determin their origin 
                  <div className="space-y-2">
                    <Label htmlFor="homeRegionId">Home Region</Label>

                    <Input
                      id="homeRegionId"
                      placeholder="R01"
                      value={form.homeRegionId}
                      onChange={(e) =>
                        setForm({
                          ...form,
                          homeRegionId: e.target.value,
                        })
                      }
                      required
                    />
                  </div>
                  */}
                </div>
              </div>

              {/* Organizer Toggle */}
              <div className="flex items-center gap-3">
                <input
                  id="registerAsOrganizer"
                  type="checkbox"
                  checked={registerAsOrganizer}
                  onChange={(e) => setRegisterAsOrganizer(e.target.checked)}
                />

                <Label htmlFor="registerAsOrganizer">
                  Register as Organizer
                </Label>
              </div>

              {/* Organizer Information */}
              {registerAsOrganizer && (
                <div className="space-y-4 border-t pt-6">
                  <h2 className="font-semibold text-lg">
                    Organizer Information
                  </h2>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="organizationName">
                        Organization Name
                      </Label>

                      <Input
                        id="organizationName"
                        value={organizer.organizationName}
                        onChange={(e) =>
                          setOrganizer({
                            ...organizer,
                            organizationName: e.target.value,
                          })
                        }
                      />
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="companyName">Company Name</Label>

                      <Input
                        id="companyName"
                        value={organizer.companyName}
                        onChange={(e) =>
                          setOrganizer({
                            ...organizer,
                            companyName: e.target.value,
                          })
                        }
                      />
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="companyEmail">Company Email</Label>

                      <Input
                        id="companyEmail"
                        type="email"
                        value={organizer.companyEmail}
                        onChange={(e) =>
                          setOrganizer({
                            ...organizer,
                            companyEmail: e.target.value,
                          })
                        }
                      />
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="companyContactName">Contact Person</Label>

                      <Input
                        id="companyContactName"
                        value={organizer.companyContactName}
                        onChange={(e) =>
                          setOrganizer({
                            ...organizer,
                            companyContactName: e.target.value,
                          })
                        }
                      />
                    </div>

                    {/* Left here incase the user can determin their origin 
                    <div className="space-y-2">
                      <Label htmlFor="fkRegionId">Organizer Region</Label>

                      <Input
                        id="fkRegionId"
                        placeholder="R01"
                        value={organizer.fkRegionId}
                        onChange={(e) =>
                          setOrganizer({
                            ...organizer,
                            fkRegionId: e.target.value,
                          })
                        }
                      />
                    </div>
*/}
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="description">Description</Label>

                    <Textarea
                      id="description"
                      rows={5}
                      value={organizer.description}
                      onChange={(e) =>
                        setOrganizer({
                          ...organizer,
                          description: e.target.value,
                        })
                      }
                    />
                  </div>
                </div>
              )}

              <Button type="submit" className="w-full">
                Complete Registration
              </Button>
            </form>
          </CardContent>
        </Card>
      </main>
    </div>
  );
}
